/**
 * Export functionality for MusicDSL
 * MIDI and PDF export
 */

import { EventType } from './ast.js';

/**
 * Convert AST to MIDI data
 * Returns a downloadable MIDI blob
 */
export function exportToMIDI(ast) {
  // Simple MIDI file generation
  // This is a basic implementation
  
  const tracks = [];
  const tempo = ast.metadata.tempo || 120;
  const microsecondsPerBeat = Math.floor(60000000 / tempo);
  
  // Convert events to MIDI events
  let currentTime = 0;
  const noteEvents = [];
  
  ast.measures.forEach(measure => {
    measure.events.forEach(event => {
      const ticks = Math.floor(event.duration * 480); // 480 ticks per quarter note
      
      if (event.type === EventType.NOTE) {
        const midiNote = pitchToMIDI(event.pitch);
        const velocity = event.dynamic ? Math.floor(event.dynamic.volume * 127) : 80;
        
        noteEvents.push({
          time: currentTime,
          type: 'noteOn',
          note: midiNote,
          velocity: velocity
        });
        
        noteEvents.push({
          time: currentTime + ticks,
          type: 'noteOff',
          note: midiNote,
          velocity: 0
        });
      } else if (event.type === EventType.CHORD) {
        event.pitches.forEach(pitch => {
          const midiNote = pitchToMIDI(pitch);
          const velocity = event.dynamic ? Math.floor(event.dynamic.volume * 127) : 80;
          
          noteEvents.push({
            time: currentTime,
            type: 'noteOn',
            note: midiNote,
            velocity: velocity
          });
          
          noteEvents.push({
            time: currentTime + ticks,
            type: 'noteOff',
            note: midiNote,
            velocity: 0
          });
        });
      }
      
      currentTime += ticks;
    });
  });
  
  // Create MIDI file structure (simplified)
  const midiData = createMIDIFile(noteEvents, tempo);
  return new Blob([midiData], { type: 'audio/midi' });
}

/**
 * Convert pitch string to MIDI note number
 */
function pitchToMIDI(pitch) {
  const noteNames = { 'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11 };
  const match = pitch.match(/^([A-G])([#b]?)(\d+)$/);
  
  if (!match) return 60; // Default to middle C
  
  const [, note, accidental, octave] = match;
  let midiNote = noteNames[note] + (parseInt(octave) + 1) * 12;
  
  if (accidental === '#') midiNote++;
  if (accidental === 'b') midiNote--;
  
  return midiNote;
}

/**
 * Create basic MIDI file data
 */
function createMIDIFile(events, tempo) {
  // This is a placeholder - full MIDI generation would require a library
  // For now, return a minimal MIDI structure
  const header = new Uint8Array([
    0x4D, 0x54, 0x68, 0x64, // "MThd"
    0x00, 0x00, 0x00, 0x06, // Header length
    0x00, 0x00, // Format 0
    0x00, 0x01, // 1 track
    0x01, 0xE0 // 480 ticks per quarter note
  ]);
  
  // Note: Full implementation would encode all events
  // This is a simplified version
  return header;
}

/**
 * Load jsPDF library dynamically
 */
let jsPDFLoaded = false;
let jsPDFPromise = null;

function loadJsPDF() {
  if (jsPDFLoaded && window.jspdf) {
    return Promise.resolve(window.jspdf.jsPDF);
  }
  
  if (jsPDFPromise) {
    return jsPDFPromise;
  }
  
  jsPDFPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    script.onload = () => {
      jsPDFLoaded = true;
      resolve(window.jspdf.jsPDF);
    };
    script.onerror = () => reject(new Error('Failed to load jsPDF library'));
    document.head.appendChild(script);
  });
  
  return jsPDFPromise;
}

/**
 * Export notation as PDF
 * Converts SVG to PDF using jsPDF
 */
export async function exportToPDF(svgElement, filename = 'music-score.pdf') {
  try {
    // Load jsPDF library
    const jsPDF = await loadJsPDF();
    
    // Get SVG dimensions
    const svgWidth = svgElement.width.baseVal.value || svgElement.clientWidth;
    const svgHeight = svgElement.height.baseVal.value || svgElement.clientHeight;
    
    // Convert SVG to canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size with higher resolution for better quality
    const scale = 2;
    canvas.width = svgWidth * scale;
    canvas.height = svgHeight * scale;
    
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const img = new Image();
    
    return new Promise((resolve, reject) => {
      img.onload = () => {
        // Fill white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw SVG image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Convert canvas to image data
        const imgData = canvas.toDataURL('image/png');
        
        // Create PDF
        // Use landscape if width > height
        const orientation = svgWidth > svgHeight ? 'landscape' : 'portrait';
        const pdf = new jsPDF({
          orientation: orientation,
          unit: 'px',
          format: [svgWidth, svgHeight]
        });
        
        pdf.addImage(imgData, 'PNG', 0, 0, svgWidth, svgHeight);
        pdf.save(filename);
        
        resolve();
      };
      
      img.onerror = reject;
      
      // Convert SVG to data URL
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      img.src = url;
    });
  } catch (error) {
    console.error('PDF export error:', error);
    throw new Error('PDF export failed. Please try SVG export instead.');
  }
}

/**
 * Export notation as SVG file
 */
export function exportToSVG(svgElement, filename = 'music-score.svg') {
  const svgData = new XMLSerializer().serializeToString(svgElement);
  const blob = new Blob([svgData], { type: 'image/svg+xml' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  
  URL.revokeObjectURL(link.href);
}

/**
 * Export notation as PNG image
 */
export async function exportToPNG(svgElement, filename = 'music-score.png') {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  const svgData = new XMLSerializer().serializeToString(svgElement);
  const img = new Image();
  
  return new Promise((resolve, reject) => {
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      
      canvas.toBlob((blob) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        URL.revokeObjectURL(link.href);
        resolve();
      }, 'image/png');
    };
    
    img.onerror = reject;
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  });
}

/**
 * Download MIDI file
 */
export function downloadMIDI(ast, filename = 'music.mid') {
  const blob = exportToMIDI(ast);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

