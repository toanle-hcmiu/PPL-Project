/**
 * VexFlow Renderer
 * Renders AST as music notation using VexFlow
 */

import { Renderer, Stave, StaveNote, Formatter, Voice, Beam, Accidental, StaveTie, Dot, Articulation, Annotation } from 'vexflow';
import { EventType, toVexFlowDuration } from './ast.js';
import { ARTICULATIONS } from './features.js';

/**
 * Converts DSL pitch to VexFlow key format
 * DSL: "C4", "D#5", "Bb3"
 * VexFlow: "c/4", "d#/5", "bb/3"
 */
function toVexFlowKey(pitch) {
  const match = pitch.match(/^([A-G])([#b]?)([0-8])$/);
  if (!match) {
    throw new Error(`Invalid pitch: ${pitch}`);
  }
  
  const [, noteName, accidental, octave] = match;
  return `${noteName.toLowerCase()}${accidental}/${octave}`;
}

/**
 * Converts DSL key signature to VexFlow format
 */
function getKeySignature(key) {
  const keyMap = {
    'C': 'C',
    'G': 'G',
    'D': 'D',
    'A': 'A',
    'E': 'E',
    'B': 'B',
    'F#': 'F#',
    'C#': 'C#',
    'F': 'F',
    'Bb': 'Bb',
    'Eb': 'Eb',
    'Ab': 'Ab',
    'Db': 'Db',
    'Gb': 'Gb',
    'Cb': 'Cb'
  };
  
  return keyMap[key] || 'C';
}

/**
 * Creates a VexFlow StaveNote from an AST event
 */
function createVexNote(event) {
  const duration = toVexFlowDuration(event.duration, event.dotted);
  
  if (event.type === EventType.REST) {
    const note = new StaveNote({
      keys: ['b/4'],
      duration: `${duration}r`
    });
    
    if (event.dotted) {
      note.addModifier(new Dot(), 0);
    }
    
    return note;
  }
  
  if (event.type === EventType.NOTE) {
    const keys = [toVexFlowKey(event.pitch)];
    const note = new StaveNote({
      keys,
      duration
    });
    
    // Add accidentals if present
    const match = event.pitch.match(/^[A-G]([#b])/);
    if (match) {
      const accidental = match[1];
      note.addModifier(new Accidental(accidental), 0);
    }
    
    if (event.dotted) {
      note.addModifier(new Dot(), 0);
    }
    
    // Add articulation
    if (event.articulation) {
      const artSymbol = event.articulation.symbol;
      let vexArt;
      if (artSymbol === '.') {
        vexArt = new Articulation('a.').setPosition(3);
      } else if (artSymbol === '>') {
        vexArt = new Articulation('a>').setPosition(3);
      } else if (artSymbol === '^') {
        vexArt = new Articulation('a@a').setPosition(3);
      } else if (artSymbol === '-') {
        vexArt = new Articulation('a-').setPosition(3);
      }
      if (vexArt) {
        note.addModifier(vexArt, 0);
      }
    }
    
    // Add dynamic annotation
    if (event.dynamic) {
      note.addModifier(new Annotation(event.dynamic.marking).setVerticalJustification(Annotation.VerticalJustify.BOTTOM).setFont('Times', 12, 'italic'), 0);
    }
    
    // Add technique annotation
    if (event.technique) {
      const techText = event.technique.symbol;
      note.addModifier(new Annotation(techText).setVerticalJustification(Annotation.VerticalJustify.TOP).setFont('Arial', 10, 'normal'), 0);
    }
    
    return note;
  }
  
  if (event.type === EventType.CHORD) {
    const keys = event.pitches.map(toVexFlowKey).sort((a, b) => {
      // Sort by octave then by note for proper vertical ordering
      const octaveA = parseInt(a.split('/')[1]);
      const octaveB = parseInt(b.split('/')[1]);
      return octaveA - octaveB;
    });
    
    const note = new StaveNote({
      keys,
      duration
    });
    
    // Add accidentals to each note in the chord
    event.pitches.forEach((pitch, idx) => {
      const match = pitch.match(/^[A-G]([#b])/);
      if (match) {
        const accidental = match[1];
        note.addModifier(new Accidental(accidental), idx);
      }
    });
    
    if (event.dotted) {
      // For chords, add a single dot to the note
      note.addModifier(new Dot(), 0);
    }
    
    // Add articulation to chord
    if (event.articulation) {
      const artSymbol = event.articulation.symbol;
      let vexArt;
      if (artSymbol === '.') {
        vexArt = new Articulation('a.').setPosition(3);
      } else if (artSymbol === '>') {
        vexArt = new Articulation('a>').setPosition(3);
      } else if (artSymbol === '^') {
        vexArt = new Articulation('a@a').setPosition(3);
      } else if (artSymbol === '-') {
        vexArt = new Articulation('a-').setPosition(3);
      }
      if (vexArt) {
        note.addModifier(vexArt, 0);
      }
    }
    
    // Add dynamic annotation to chord
    if (event.dynamic) {
      note.addModifier(new Annotation(event.dynamic.marking).setVerticalJustification(Annotation.VerticalJustify.BOTTOM).setFont('Times', 12, 'italic'), 0);
    }
    
    // Add technique annotation to chord
    if (event.technique) {
      const techText = event.technique.symbol;
      note.addModifier(new Annotation(techText).setVerticalJustification(Annotation.VerticalJustify.TOP).setFont('Arial', 10, 'normal'), 0);
    }
    
    return note;
  }
  
  throw new Error(`Unknown event type: ${event.type}`);
}

/**
 * Main render function
 * Renders the AST to the target DOM element
 */
export function render(ast, targetElement) {
  // Clear previous content
  targetElement.innerHTML = '';
  
  const { metadata, measures } = ast;
  
  // Get container dimensions
  const containerWidth = targetElement.clientWidth || 800;
  
  // Calculate dimensions - less measures per line for better readability
  const measuresPerLine = Math.min(3, Math.max(2, Math.floor(containerWidth / 300)));
  const totalLines = Math.ceil(measures.length / measuresPerLine);
  
  // Calculate stave dimensions with tighter vertical spacing
  const margin = 30;
  const staveWidth = (containerWidth - margin * 2) / measuresPerLine;
  const staveHeight = 130; // Reduced from 180 for tighter spacing
  
  const width = containerWidth;
  const height = totalLines * staveHeight + margin * 2;
  
  // Create VexFlow renderer
  const renderer = new Renderer(targetElement, Renderer.Backends.SVG);
  renderer.resize(width, height);
  const context = renderer.getContext();
  
  let x = margin / 2;
  let y = margin;
  let measureCount = 0;
  
  // Keep track of ties across measures
  let tieStartNote = null;
  let tieStartStaveNote = null;
  
  measures.forEach((measure, measureIdx) => {
    // Create stave
    const stave = new Stave(x, y, staveWidth);
    
    // Add clef, time signature, and key signature to first stave only
    if (measureIdx === 0) {
      stave.addClef('treble');
      stave.addTimeSignature(metadata.meter);
      
      // Add key signature if not C major
      if (metadata.key && metadata.key !== 'C') {
        stave.addKeySignature(getKeySignature(metadata.key));
      }
    }
    
    // Draw stave
    stave.setContext(context).draw();
    
    // Convert events to VexFlow notes
    const vexNotes = [];
    const ties = [];
    
    measure.events.forEach((event, eventIdx) => {
      const vexNote = createVexNote(event);
      vexNotes.push(vexNote);
      
      // Handle ties
      if (event.tieStart) {
        tieStartNote = event;
        tieStartStaveNote = vexNote;
      }
      
      if (event.tieEnd && tieStartStaveNote) {
        const tie = new StaveTie({
          first_note: tieStartStaveNote,
          last_note: vexNote,
          first_indices: [0],
          last_indices: [0]
        });
        ties.push(tie);
        tieStartNote = null;
        tieStartStaveNote = null;
      }
    });
    
    if (vexNotes.length > 0) {
      // Create voice and format notes
      const voice = new Voice({
        num_beats: parseInt(metadata.meter.split('/')[0]),
        beat_value: parseInt(metadata.meter.split('/')[1])
      });
      
      // Use SOFT mode to allow flexibility in note durations
      if (Voice.Mode) {
        voice.setMode(Voice.Mode.SOFT);
      } else {
        // Fallback for VexFlow versions that use string mode
        voice.setMode('soft');
      }
      voice.addTickables(vexNotes);
      
      // Format and draw with more space for annotations
      new Formatter()
        .joinVoices([voice])
        .format([voice], staveWidth - 80);
      
      voice.draw(context, stave);
      
      // Draw ties
      ties.forEach(tie => tie.setContext(context).draw());
    }
    
    // Move to next position
    measureCount++;
    if (measureCount >= measuresPerLine) {
      x = margin / 2;
      y += staveHeight;
      measureCount = 0;
    } else {
      x += staveWidth;
    }
  });
}

