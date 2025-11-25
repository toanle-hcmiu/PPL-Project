/**
 * AST (Abstract Syntax Tree) definitions for MusicDSL
 * Provides the internal data model used by parser, renderer, and playback engine
 */

/**
 * Duration values normalized to whole note = 1.0
 */
export const DURATION_VALUES = {
  // Numeric durations
  '1': 1.0,      // whole note
  '2': 0.5,      // half note
  '4': 0.25,     // quarter note
  '8': 0.125,    // eighth note
  '16': 0.0625,  // sixteenth note
  '32': 0.03125, // thirty-second note
  
  // Letter durations
  'w': 1.0,      // whole
  'h': 0.5,      // half
  'q': 0.25,     // quarter
  '8': 0.125,    // eighth
  '16': 0.0625,  // sixteenth
  '32': 0.03125  // thirty-second
};

/**
 * Applies dotted duration modifier (multiplies by 1.5)
 */
export function applyDotted(duration) {
  return duration * 1.5;
}

/**
 * Parse duration string (e.g., "q", "h.", "4", "8.") into normalized value
 */
export function parseDuration(durationStr) {
  if (!durationStr) {
    throw new Error('Duration is required');
  }
  
  const isDotted = durationStr.endsWith('.');
  const baseDuration = isDotted ? durationStr.slice(0, -1) : durationStr;
  
  const baseValue = DURATION_VALUES[baseDuration];
  if (baseValue === undefined) {
    throw new Error(`Invalid duration: ${durationStr}`);
  }
  
  return isDotted ? applyDotted(baseValue) : baseValue;
}

/**
 * Convert normalized duration back to VexFlow duration string
 */
export function toVexFlowDuration(normalizedDuration, isDotted = false) {
  // VexFlow uses strings like "w", "h", "q", "8", "16", "32"
  const epsilon = 0.0001;
  
  if (isDotted) {
    normalizedDuration = normalizedDuration / 1.5;
  }
  
  if (Math.abs(normalizedDuration - 1.0) < epsilon) return 'w';
  if (Math.abs(normalizedDuration - 0.5) < epsilon) return 'h';
  if (Math.abs(normalizedDuration - 0.25) < epsilon) return 'q';
  if (Math.abs(normalizedDuration - 0.125) < epsilon) return '8';
  if (Math.abs(normalizedDuration - 0.0625) < epsilon) return '16';
  if (Math.abs(normalizedDuration - 0.03125) < epsilon) return '32';
  
  // Default to quarter if unknown
  return 'q';
}

/**
 * Event types in the AST
 */
export const EventType = {
  NOTE: 'note',
  REST: 'rest',
  CHORD: 'chord'
};

/**
 * Creates a note event
 */
export function createNote(pitch, duration, dotted = false, tieStart = false, tieEnd = false, lineNum = null, dynamic = null, articulation = null, technique = null) {
  return {
    type: EventType.NOTE,
    pitch,           // e.g., "C4", "D#5", "Bb3"
    duration,        // normalized value (0.25 for quarter, etc.)
    dotted,
    tieStart,
    tieEnd,
    lineNum,
    dynamic,         // dynamic marking (pp, p, mf, f, ff, etc.)
    articulation,    // articulation (staccato, accent, fermata, etc.)
    technique        // guitar/piano technique (slide, hammer-on, pedal, etc.)
  };
}

/**
 * Creates a rest event
 */
export function createRest(duration, dotted = false, lineNum = null) {
  return {
    type: EventType.REST,
    duration,        // normalized value
    dotted,
    lineNum
  };
}

/**
 * Creates a chord event (multiple notes sounding simultaneously)
 */
export function createChord(pitches, duration, dotted = false, tieStart = false, tieEnd = false, lineNum = null, dynamic = null, articulation = null, technique = null) {
  return {
    type: EventType.CHORD,
    pitches,         // array of pitch strings, e.g., ["C4", "E4", "G4"]
    duration,        // normalized value
    dotted,
    tieStart,
    tieEnd,
    lineNum,
    dynamic,         // dynamic marking
    articulation,    // articulation
    technique        // guitar/piano technique
  };
}

/**
 * Creates a measure
 */
export function createMeasure(events = []) {
  const totalDuration = events.reduce((sum, event) => sum + event.duration, 0);
  
  return {
    events,
    totalDuration
  };
}

/**
 * Creates the root AST node representing the complete score
 */
export function createScore(metadata = {}, measures = [], tempoChanges = []) {
  return {
    metadata: {
      title: metadata.title || 'Untitled',
      tempo: metadata.tempo || 120,
      meter: metadata.meter || '4/4',
      key: metadata.key || 'C',
      instrument: metadata.instrument || 'piano'
    },
    measures,
    tempoChanges  // array of { measureIndex, tempo } for tempo changes mid-piece
  };
}

/**
 * Validates that a measure's duration matches the time signature
 */
export function validateMeasureDuration(measure, timeSig) {
  const [beats, beatValue] = timeSig.split('/').map(Number);
  // Calculate expected duration in whole notes
  // e.g., 4/4 = 4 quarter notes = 1 whole note
  // e.g., 3/4 = 3 quarter notes = 0.75 whole notes
  const expectedDuration = beats / beatValue;
  const epsilon = 0.0001;
  
  const difference = Math.abs(measure.totalDuration - expectedDuration);
  
  if (difference > epsilon) {
    return {
      valid: false,
      expected: expectedDuration,
      actual: measure.totalDuration,
      message: `Measure duration ${measure.totalDuration.toFixed(3)} does not match time signature ${timeSig} (expected ${expectedDuration.toFixed(3)})`
    };
  }
  
  return { valid: true };
}

/**
 * Parse time signature into beats and beat value
 */
export function parseTimeSig(timeSig) {
  const parts = timeSig.split('/');
  if (parts.length !== 2) {
    throw new Error(`Invalid time signature: ${timeSig}`);
  }
  
  const beats = parseInt(parts[0], 10);
  const beatValue = parseInt(parts[1], 10);
  
  if (isNaN(beats) || isNaN(beatValue) || beats <= 0 || beatValue <= 0) {
    throw new Error(`Invalid time signature: ${timeSig}`);
  }
  
  return { beats, beatValue };
}

