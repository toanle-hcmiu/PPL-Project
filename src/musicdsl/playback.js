/**
 * Tone.js Playback Engine
 * Converts AST to audio playback with dynamics and articulations
 */

import * as Tone from 'tone';
import { EventType } from './ast.js';
import { INSTRUMENTS, applyArticulationTiming, applyArticulationVolume, applyTechniqueTiming, applyTechniqueVolume } from './features.js';

/**
 * Playback engine class
 */
class PlaybackEngine {
  constructor() {
    this.synth = null;
    this.currentAST = null;
    this.sequence = null;
    this.isPlaying = false;
    this.scheduledEvents = [];
    this.stopTimeout = null;
  }
  
  /**
   * Initialize the synthesizer with instrument
   */
  initialize(instrument = 'piano') {
    // Dispose old synth if changing instruments
    if (this.synth && this.currentInstrument !== instrument) {
      this.synth.dispose();
      this.synth = null;
    }
    
    if (!this.synth) {
      const instrumentConfig = INSTRUMENTS[instrument] || INSTRUMENTS['piano'];
      
      this.synth = new Tone.PolySynth(Tone.Synth, instrumentConfig.options).toDestination();
      
      // Set volume
      this.synth.volume.value = -6;
      this.currentInstrument = instrument;
    }
  }
  
  /**
   * Prepare playback from AST
   */
  preparePlayback(ast) {
    this.currentAST = ast;
    const instrument = ast.metadata.instrument || 'piano';
    this.initialize(instrument);
  }
  
  /**
   * Convert AST to a flat list of timed events with dynamics and articulations
   */
  convertToTimedEvents(ast) {
    const events = [];
    const tempo = ast.metadata.tempo;
    const quarterNoteDuration = 60 / tempo; // Duration of a quarter note in seconds
    
    let currentTime = 0;
    let currentDynamicVolume = 0.65; // Default mf
    
    ast.measures.forEach(measure => {
      measure.events.forEach(event => {
        // Calculate actual duration in seconds
        // event.duration is normalized (0.25 = quarter note)
        let durationInSeconds = event.duration * (quarterNoteDuration * 4);
        
        // Apply articulation timing modifications
        if (event.articulation) {
          durationInSeconds = applyArticulationTiming(durationInSeconds, event.articulation);
        }
        
        // Apply technique timing modifications
        if (event.technique) {
          durationInSeconds = applyTechniqueTiming(durationInSeconds, event.technique);
        }
        
        // Determine volume for this event
        let volume = currentDynamicVolume;
        if (event.dynamic) {
          volume = event.dynamic.volume;
          currentDynamicVolume = volume; // Update current dynamic level
        }
        
        // Apply articulation volume modifications
        if (event.articulation) {
          volume = applyArticulationVolume(volume, event.articulation);
        }
        
        // Apply technique volume modifications
        if (event.technique) {
          volume = applyTechniqueVolume(volume, event.technique);
        }
        
        if (event.type === EventType.NOTE) {
          events.push({
            time: currentTime,
            duration: durationInSeconds,
            notes: [event.pitch],
            type: 'note',
            volume: volume
          });
        } else if (event.type === EventType.CHORD) {
          events.push({
            time: currentTime,
            duration: durationInSeconds,
            notes: event.pitches,
            type: 'chord',
            volume: volume
          });
        }
        // Rests are just silence - advance time but don't add event
        
        // Advance time by the ORIGINAL duration (not the shortened staccato version)
        currentTime += event.duration * (quarterNoteDuration * 4);
      });
    });
    
    return events;
  }
  
  /**
   * Play the prepared AST
   */
  async play() {
    if (!this.currentAST) {
      throw new Error('No AST prepared for playback');
    }
    
    if (this.isPlaying) {
      console.warn('Playback already in progress');
      return;
    }
    
    // Ensure Tone.js audio context is started
    await Tone.start();
    
    this.initialize();
    
    // Make sure transport is stopped and cleared before starting
    Tone.Transport.stop();
    Tone.Transport.cancel();
    
    this.isPlaying = true;
    
    // Convert AST to timed events
    const events = this.convertToTimedEvents(this.currentAST);
    
    // Clear any previously scheduled events
    this.scheduledEvents.forEach(eventId => {
      Tone.Transport.clear(eventId);
    });
    this.scheduledEvents = [];
    
    // Schedule all events using Transport with relative time
    events.forEach(event => {
      // Use relative time from Transport position (starts at 0)
      event.notes.forEach(note => {
        const eventId = Tone.Transport.schedule((time) => {
          if (this.isPlaying && this.synth) {
            // Apply volume dynamically
            const velocity = event.volume || 0.65;
            this.synth.triggerAttackRelease(note, event.duration, time, velocity);
          }
        }, event.time);
        
        this.scheduledEvents.push(eventId);
      });
    });
    
    // Calculate total duration and auto-stop
    const totalDuration = events.length > 0 
      ? Math.max(...events.map(e => e.time + e.duration))
      : 0;
    
    // Start Tone.js transport from the beginning
    Tone.Transport.start();
    
    // Schedule stop callback
    this.stopTimeout = setTimeout(() => {
      this.stop();
    }, (totalDuration + 0.5) * 1000); // Add 0.5s buffer
  }
  
  /**
   * Stop playback
   */
  stop() {
    if (!this.isPlaying) {
      return;
    }
    
    // Stop the transport
    Tone.Transport.stop();
    Tone.Transport.cancel();
    
    // Release all currently playing notes immediately
    if (this.synth) {
      this.synth.releaseAll();
    }
    
    // Clear the auto-stop timeout
    if (this.stopTimeout) {
      clearTimeout(this.stopTimeout);
      this.stopTimeout = null;
    }
    
    // Clear scheduled events
    this.scheduledEvents.forEach(eventId => {
      Tone.Transport.clear(eventId);
    });
    this.scheduledEvents = [];
    this.isPlaying = false;
  }
  
  /**
   * Check if currently playing
   */
  getIsPlaying() {
    return this.isPlaying;
  }
  
  /**
   * Cleanup
   */
  dispose() {
    this.stop();
    if (this.synth) {
      this.synth.dispose();
      this.synth = null;
    }
  }
}

// Export singleton instance
export const playbackEngine = new PlaybackEngine();

