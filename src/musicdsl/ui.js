/**
 * UI Controller for MusicDSL Editor
 * Handles user interactions and coordinates parser, renderer, and playback
 */

import { parse } from './parser.js';
import { render } from './renderer.js';
import { playbackEngine } from './playback.js';
import { exportToSVG, exportToPNG, exportToPDF, downloadMIDI } from './export.js';

/**
 * UI Controller class
 */
export class MusicDSLUI {
  constructor() {
    this.currentAST = null;
    this.elements = {};
  }
  
  /**
   * Initialize the UI
   */
  initialize() {
    // Get DOM elements
    this.elements.editor = document.getElementById('dsl-editor');
    this.elements.renderBtn = document.getElementById('render-btn');
    this.elements.playBtn = document.getElementById('play-btn');
    this.elements.stopBtn = document.getElementById('stop-btn');
    this.elements.statusBar = document.getElementById('status-bar');
    this.elements.notationOutput = document.getElementById('notation-output');
    this.elements.exampleSelect = document.getElementById('example-select');
    this.elements.tempoControl = document.getElementById('tempo-control');
    this.elements.tempoValue = document.getElementById('tempo-value');
    this.elements.exportSvgBtn = document.getElementById('export-svg-btn');
    this.elements.exportPngBtn = document.getElementById('export-png-btn');
    this.elements.exportPdfBtn = document.getElementById('export-pdf-btn');
    this.elements.exportMidiBtn = document.getElementById('export-midi-btn');
    this.elements.scoreMetadata = document.getElementById('score-metadata');
    this.elements.metaTitle = document.getElementById('meta-title');
    this.elements.metaComposer = document.getElementById('meta-composer');
    this.elements.metaTempo = document.getElementById('meta-tempo');
    this.elements.metaMeter = document.getElementById('meta-meter');
    this.elements.metaKey = document.getElementById('meta-key');
    this.elements.metaInstrument = document.getElementById('meta-instrument');
    
    // Attach event listeners
    this.elements.renderBtn.addEventListener('click', () => this.handleRender());
    this.elements.playBtn.addEventListener('click', () => this.handlePlay());
    this.elements.stopBtn.addEventListener('click', () => this.handleStop());
    this.elements.exampleSelect.addEventListener('change', (e) => this.handleExampleSelect(e));
    this.elements.tempoControl.addEventListener('input', (e) => this.handleTempoChange(e));
    this.elements.exportSvgBtn.addEventListener('click', () => this.handleExportSVG());
    this.elements.exportPngBtn.addEventListener('click', () => this.handleExportPNG());
    this.elements.exportPdfBtn.addEventListener('click', () => this.handleExportPDF());
    this.elements.exportMidiBtn.addEventListener('click', () => this.handleExportMIDI());
    
    // Load default example
    this.loadDefaultExample();
  }
  
  /**
   * Load a default example into the editor
   */
  loadDefaultExample() {
    const defaultExample = `// Simple Melody
title: Simple Melody
instrument: piano
tempo: 120
meter: 4/4
key: C

| C4 q D4 q E4 q F4 q |
| G4 h r h |
| [C4 E4 G4] w |`;
    
    this.elements.editor.value = defaultExample;
    this.originalTempo = null;
  }
  
  /**
   * Set available examples
   */
  setExamples(examples) {
    this.elements.exampleSelect.innerHTML = '<option value="">-- Select Example --</option>';
    
    examples.forEach((example, idx) => {
      const option = document.createElement('option');
      option.value = idx;
      option.textContent = example.title;
      this.elements.exampleSelect.appendChild(option);
    });
    
    this.examples = examples;
  }
  
  /**
   * Handle example selection
   */
  handleExampleSelect(event) {
    const idx = event.target.value;
    if (idx === '') return;
    
    const example = this.examples[parseInt(idx)];
    if (example) {
      this.elements.editor.value = example.dsl;
      this.updateStatus('Example loaded. Click Render to see the notation.', 'success');
    }
  }
  
  /**
   * Handle render button click
   */
  handleRender() {
    const dslText = this.elements.editor.value;
    
    if (!dslText.trim()) {
      this.updateStatus('Please enter some DSL code', 'error');
      return;
    }
    
    // Parse DSL
    const result = parse(dslText);
    
    if (!result.success) {
      this.updateStatus(`Parse Error: ${result.error}`, 'error');
      this.currentAST = null;
      this.elements.playBtn.disabled = true;
      this.elements.notationOutput.innerHTML = '';
      return;
    }
    
    // Store AST
    this.currentAST = result.ast;
    
    // Update metadata display
    this.updateMetadataDisplay(result.ast);
    
    // Render notation
    try {
      render(result.ast, this.elements.notationOutput);
      
      // Update status with warnings if any
      let statusMsg = 'Rendered successfully!';
      if (result.warnings && result.warnings.length > 0) {
        statusMsg += ' Warnings: ' + result.warnings.join('; ');
        this.updateStatus(statusMsg, 'warning');
      } else {
        this.updateStatus(statusMsg, 'success');
      }
      
      // Enable play and export buttons
      this.elements.playBtn.disabled = false;
      this.elements.exportSvgBtn.disabled = false;
      this.elements.exportPngBtn.disabled = false;
      this.elements.exportPdfBtn.disabled = false;
      this.elements.exportMidiBtn.disabled = false;
      
      // Store original tempo and update tempo control
      this.originalTempo = result.ast.metadata.tempo;
      this.elements.tempoControl.value = this.originalTempo;
      this.elements.tempoValue.textContent = `${this.originalTempo} BPM`;
      
      // Prepare playback
      playbackEngine.preparePlayback(result.ast);
      
    } catch (error) {
      this.updateStatus(`Render Error: ${error.message}`, 'error');
      this.currentAST = null;
      this.elements.playBtn.disabled = true;
    }
  }
  
  /**
   * Handle play button click
   */
  async handlePlay() {
    if (!this.currentAST) {
      this.updateStatus('Please render the notation first', 'error');
      return;
    }
    
    try {
      this.elements.playBtn.disabled = true;
      this.elements.stopBtn.disabled = false;
      this.elements.renderBtn.disabled = true;
      
      this.updateStatus('Playing...', 'success');
      
      await playbackEngine.play();
      
      // Note: playback will auto-stop after completion
      // The stop handler will re-enable buttons
      
    } catch (error) {
      this.updateStatus(`Playback Error: ${error.message}`, 'error');
      this.handleStop();
    }
  }
  
  /**
   * Handle stop button click
   */
  handleStop() {
    playbackEngine.stop();
    
    this.elements.playBtn.disabled = false;
    this.elements.stopBtn.disabled = true;
    this.elements.renderBtn.disabled = false;
    
    this.updateStatus('Playback stopped', 'success');
  }
  
  /**
   * Update status bar
   */
  updateStatus(message, type = 'info') {
    this.elements.statusBar.textContent = message;
    this.elements.statusBar.className = 'status-bar';
    
    if (type) {
      this.elements.statusBar.classList.add(type);
    }
  }
  
  /**
   * Update metadata display
   */
  updateMetadataDisplay(ast) {
    const metadata = ast.metadata;
    
    // Show metadata section
    this.elements.scoreMetadata.style.display = 'block';
    
    // Update title
    this.elements.metaTitle.textContent = metadata.title || 'Untitled';
    
    // Update composer (only show if present)
    if (metadata.composer) {
      this.elements.metaComposer.textContent = `by ${metadata.composer}`;
      this.elements.metaComposer.style.display = 'block';
    } else {
      this.elements.metaComposer.style.display = 'none';
    }
    
    // Update info fields
    this.elements.metaTempo.textContent = `♩ = ${metadata.tempo} BPM`;
    this.elements.metaMeter.textContent = `${metadata.meter}`;
    this.elements.metaKey.textContent = `Key: ${metadata.key}`;
    
    if (metadata.instrument) {
      this.elements.metaInstrument.textContent = `🎹 ${metadata.instrument.charAt(0).toUpperCase() + metadata.instrument.slice(1)}`;
    }
  }
  
  /**
   * Handle tempo control change
   */
  handleTempoChange(event) {
    const tempo = parseInt(event.target.value);
    this.elements.tempoValue.textContent = `${tempo} BPM`;
    
    // Update AST tempo if we have one
    if (this.currentAST) {
      this.currentAST.metadata.tempo = tempo;
      playbackEngine.preparePlayback(this.currentAST);
    }
  }
  
  /**
   * Handle SVG export
   */
  handleExportSVG() {
    const svg = this.elements.notationOutput.querySelector('svg');
    if (svg) {
      const title = this.currentAST?.metadata?.title || 'music-score';
      exportToSVG(svg, `${title}.svg`);
      this.updateStatus('SVG exported successfully', 'success');
    }
  }
  
  /**
   * Handle PNG export
   */
  async handleExportPNG() {
    const svg = this.elements.notationOutput.querySelector('svg');
    if (svg) {
      try {
        const title = this.currentAST?.metadata?.title || 'music-score';
        await exportToPNG(svg, `${title}.png`);
        this.updateStatus('PNG exported successfully', 'success');
      } catch (error) {
        this.updateStatus(`PNG export failed: ${error.message}`, 'error');
      }
    }
  }
  
  /**
   * Handle PDF export
   */
  async handleExportPDF() {
    const svg = this.elements.notationOutput.querySelector('svg');
    if (svg) {
      try {
        this.updateStatus('Generating PDF...', 'success');
        const title = this.currentAST?.metadata?.title || 'music-score';
        await exportToPDF(svg, `${title}.pdf`);
        this.updateStatus('PDF exported successfully', 'success');
      } catch (error) {
        this.updateStatus(`PDF export failed: ${error.message}`, 'error');
      }
    }
  }
  
  /**
   * Handle MIDI export
   */
  handleExportMIDI() {
    if (this.currentAST) {
      try {
        const title = this.currentAST.metadata.title || 'music';
        downloadMIDI(this.currentAST, `${title}.mid`);
        this.updateStatus('MIDI exported successfully', 'success');
      } catch (error) {
        this.updateStatus(`MIDI export failed: ${error.message}`, 'error');
      }
    }
  }
  
  /**
   * Cleanup
   */
  dispose() {
    playbackEngine.dispose();
  }
}

