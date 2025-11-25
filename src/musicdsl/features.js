/**
 * Enhanced features for MusicDSL
 * Phase 2: Dynamics, Articulations, Tempo Changes
 */

/**
 * Dynamic markings and their relative volumes (0.0 to 1.0)
 */
export const DYNAMICS = {
  'ppp': 0.1,   // pianississimo
  'pp': 0.2,    // pianissimo
  'p': 0.35,    // piano
  'mp': 0.5,    // mezzo-piano
  'mf': 0.65,   // mezzo-forte
  'f': 0.8,     // forte
  'ff': 0.9,    // fortissimo
  'fff': 1.0    // fortississimo
};

/**
 * Articulation markings
 */
export const ARTICULATIONS = {
  '.': 'staccato',      // short, detached
  '>': 'accent',        // emphasized
  '^': 'fermata',       // hold longer
  '-': 'tenuto',        // full value
  'v': 'marcato'        // stressed
};

/**
 * Guitar techniques
 */
export const GUITAR_TECHNIQUES = {
  'sl': 'slide',           // slide between notes
  'h': 'hammer-on',        // hammer on (ascending)
  'p': 'pull-off',         // pull off (descending)
  'pm': 'palm-mute',       // muted/dampened
  'b': 'bend',             // string bend
  'vib': 'vibrato',        // vibrato effect
  'harm': 'harmonic',      // natural/artificial harmonic
  'tr': 'trill',           // rapid alternation
  't': 'tap',              // finger tapping
  'x': 'dead-note'         // muted percussive note
};

/**
 * Piano techniques
 */
export const PIANO_TECHNIQUES = {
  'ped': 'pedal',          // sustain pedal
  'arp': 'arpeggio',       // broken chord
  'gliss': 'glissando',    // slide across keys
  'tr': 'trill',           // rapid alternation
  'trem': 'tremolo',       // rapid repetition
  'grace': 'grace-note',   // ornamental note
  'turn': 'turn',          // ornamental figure
  'mord': 'mordent'        // ornamental trill
};

/**
 * Parse dynamic marking from token
 */
export function parseDynamic(token) {
  const dynamic = token.toLowerCase();
  if (DYNAMICS[dynamic] !== undefined) {
    return {
      type: 'dynamic',
      marking: dynamic,
      volume: DYNAMICS[dynamic]
    };
  }
  return null;
}

/**
 * Parse articulation from token
 */
export function parseArticulation(token) {
  if (ARTICULATIONS[token]) {
    return {
      type: 'articulation',
      symbol: token,
      name: ARTICULATIONS[token]
    };
  }
  return null;
}

/**
 * Parse guitar technique from token
 */
export function parseGuitarTechnique(token) {
  const lowerToken = token.toLowerCase();
  if (GUITAR_TECHNIQUES[lowerToken]) {
    return {
      type: 'guitar-technique',
      symbol: lowerToken,
      name: GUITAR_TECHNIQUES[lowerToken]
    };
  }
  return null;
}

/**
 * Parse piano technique from token
 */
export function parsePianoTechnique(token) {
  const lowerToken = token.toLowerCase();
  if (PIANO_TECHNIQUES[lowerToken]) {
    return {
      type: 'piano-technique',
      symbol: lowerToken,
      name: PIANO_TECHNIQUES[lowerToken]
    };
  }
  return null;
}

/**
 * Apply articulation to duration
 * Staccato shortens notes, fermata lengthens them
 */
export function applyArticulationTiming(duration, articulation) {
  if (!articulation) return duration;
  
  switch (articulation.name) {
    case 'staccato':
      return duration * 0.5; // Play at half duration
    case 'fermata':
      return duration * 1.5; // Hold 50% longer
    case 'tenuto':
      return duration; // Full value (no change)
    case 'accent':
      return duration; // No timing change, just volume
    case 'marcato':
      return duration * 0.9; // Slightly shortened
    default:
      return duration;
  }
}

/**
 * Apply technique timing modifications
 */
export function applyTechniqueTiming(duration, technique) {
  if (!technique) return duration;
  
  switch (technique.name) {
    // Guitar techniques
    case 'palm-mute':
      return duration * 0.6; // Dampened, shorter
    case 'hammer-on':
    case 'pull-off':
      return duration * 0.8; // Slightly shortened
    case 'slide':
      return duration * 1.2; // Extended for slide time
    case 'vibrato':
    case 'bend':
      return duration; // Normal duration
    case 'trill':
    case 'tremolo':
      return duration; // Normal duration, rapid notes
    case 'dead-note':
      return duration * 0.3; // Very short, percussive
    
    // Piano techniques
    case 'pedal':
      return duration * 1.3; // Sustained longer
    case 'glissando':
      return duration * 1.1; // Slightly extended
    case 'arpeggio':
      return duration * 0.9; // Each note shortened
    case 'grace-note':
      return duration * 0.2; // Very brief
    
    default:
      return duration;
  }
}

/**
 * Apply articulation to volume
 */
export function applyArticulationVolume(volume, articulation) {
  if (!articulation) return volume;
  
  switch (articulation.name) {
    case 'accent':
      return Math.min(1.0, volume * 1.3); // 30% louder
    case 'marcato':
      return Math.min(1.0, volume * 1.2); // 20% louder
    default:
      return volume;
  }
}

/**
 * Apply technique volume modifications
 */
export function applyTechniqueVolume(volume, technique) {
  if (!technique) return volume;
  
  switch (technique.name) {
    // Guitar techniques
    case 'palm-mute':
      return volume * 0.5; // Much quieter, dampened
    case 'dead-note':
      return volume * 0.3; // Very quiet, percussive
    case 'harmonic':
      return volume * 0.7; // Softer, ethereal
    case 'tap':
      return volume * 0.9; // Slightly softer
    case 'accent':
      return Math.min(1.0, volume * 1.3); // Emphasized
    
    // Piano techniques
    case 'pedal':
      return volume * 1.1; // Slightly fuller
    case 'grace-note':
      return volume * 0.6; // Softer, ornamental
    
    default:
      return volume;
  }
}

/**
 * Instrument presets using Tone.js synths
 */
export const INSTRUMENTS = {
  'piano': {
    type: 'PolySynth',
    options: {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.02, decay: 0.1, sustain: 0.3, release: 1 }
    }
  },
  'organ': {
    type: 'PolySynth',
    options: {
      oscillator: { type: 'sine' },
      envelope: { attack: 0.05, decay: 0.2, sustain: 0.5, release: 0.8 }
    }
  },
  'strings': {
    type: 'PolySynth',
    options: {
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.1, decay: 0.3, sustain: 0.7, release: 1.5 }
    }
  },
  'brass': {
    type: 'PolySynth',
    options: {
      oscillator: { type: 'square' },
      envelope: { attack: 0.05, decay: 0.1, sustain: 0.6, release: 0.4 }
    }
  }
};

