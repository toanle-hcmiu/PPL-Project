/**
 * MusicDSL Parser
 * Converts DSL text into an AST (Abstract Syntax Tree)
 */

import {
  createScore,
  createMeasure,
  createNote,
  createRest,
  createChord,
  parseDuration,
  validateMeasureDuration,
  parseTimeSig
} from './ast.js';

import {
  parseDynamic,
  parseArticulation,
  parseGuitarTechnique,
  parsePianoTechnique
} from './features.js';

/**
 * Parses a pitch string like "C4", "D#5", "Bb3"
 * Returns { noteName, accidental, octave } or throws error
 */
function parsePitch(pitchStr, lineNum) {
  const match = pitchStr.match(/^([A-G])([#b]?)([0-8])$/);
  
  if (!match) {
    throw new Error(`Invalid pitch: "${pitchStr}" at line ${lineNum}`);
  }
  
  const [, noteName, accidental, octave] = match;
  
  return {
    noteName,
    accidental: accidental || '',
    octave: parseInt(octave, 10),
    full: pitchStr
  };
}

/**
 * Tokenizes a line into meaningful tokens
 */
function tokenizeLine(line) {
  // Remove comments (// style)
  const commentIndex = line.indexOf('//');
  if (commentIndex !== -1) {
    line = line.substring(0, commentIndex);
  }
  
  // Split by whitespace but keep special characters
  const tokens = [];
  let current = '';
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '|' || char === '[' || char === ']' || char === '~') {
      if (current.trim()) {
        tokens.push(current.trim());
        current = '';
      }
      tokens.push(char);
    } else if (char === ' ' || char === '\t') {
      if (current.trim()) {
        tokens.push(current.trim());
        current = '';
      }
    } else {
      current += char;
    }
  }
  
  if (current.trim()) {
    tokens.push(current.trim());
  }
  
  return tokens;
}

/**
 * Parses metadata line (e.g., "tempo: 120")
 */
function parseMetadata(line) {
  const colonIndex = line.indexOf(':');
  if (colonIndex === -1) {
    return null;
  }
  
  const key = line.substring(0, colonIndex).trim().toLowerCase();
  const value = line.substring(colonIndex + 1).trim();
  
  return { key, value };
}

/**
 * Parses a note token and duration token, plus optional dynamic/articulation
 */
function parseNoteEvent(pitchToken, durationToken, lineNum, extraTokens = []) {
  const pitch = parsePitch(pitchToken, lineNum);
  
  if (!durationToken) {
    throw new Error(`Missing duration for note ${pitchToken} at line ${lineNum}`);
  }
  
  const isDotted = durationToken.endsWith('.');
  const duration = parseDuration(durationToken);
  
  // Check for dynamics, articulations, and techniques in extra tokens
  let dynamic = null;
  let articulation = null;
  let technique = null;
  
  for (const token of extraTokens) {
    const dynCheck = parseDynamic(token);
    if (dynCheck) {
      dynamic = dynCheck;
      continue;
    }
    
    const artCheck = parseArticulation(token);
    if (artCheck) {
      articulation = artCheck;
      continue;
    }
    
    const guitarTech = parseGuitarTechnique(token);
    if (guitarTech) {
      technique = guitarTech;
      continue;
    }
    
    const pianoTech = parsePianoTechnique(token);
    if (pianoTech) {
      technique = pianoTech;
      continue;
    }
  }
  
  return createNote(pitch.full, duration, isDotted, false, false, lineNum, dynamic, articulation, technique);
}

/**
 * Parses a rest token and duration token
 */
function parseRestEvent(durationToken, lineNum) {
  if (!durationToken) {
    throw new Error(`Missing duration for rest at line ${lineNum}`);
  }
  
  const isDotted = durationToken.endsWith('.');
  const duration = parseDuration(durationToken);
  
  return createRest(duration, isDotted, lineNum);
}

/**
 * Parses a chord from tokens between [ and ]
 */
function parseChordEvent(tokens, startIdx, lineNum) {
  const pitches = [];
  let idx = startIdx + 1; // Skip opening [
  
  // Collect pitches until we hit ]
  while (idx < tokens.length && tokens[idx] !== ']') {
    try {
      const pitch = parsePitch(tokens[idx], lineNum);
      pitches.push(pitch.full);
    } catch (e) {
      throw new Error(`Invalid pitch in chord: ${tokens[idx]} at line ${lineNum}`);
    }
    idx++;
  }
  
  if (idx >= tokens.length || tokens[idx] !== ']') {
    throw new Error(`Unclosed chord at line ${lineNum}`);
  }
  
  idx++; // Skip closing ]
  
  if (pitches.length === 0) {
    throw new Error(`Empty chord at line ${lineNum}`);
  }
  
  // Next token should be duration
  if (idx >= tokens.length) {
    throw new Error(`Missing duration for chord at line ${lineNum}`);
  }
  
  const durationToken = tokens[idx];
  const isDotted = durationToken.endsWith('.');
  const duration = parseDuration(durationToken);
  idx++;
  
  // Check for dynamics, articulations, and techniques after duration
  let dynamic = null;
  let articulation = null;
  let technique = null;
  const extraTokens = [];
  
  // Stop when we hit: measure delimiter, another note, rest, or chord start
  while (idx < tokens.length && tokens[idx] !== '|' && 
         !tokens[idx].match(/^[A-G][#b]?[0-8]$/) && tokens[idx] !== 'r' && tokens[idx] !== '[') {
    extraTokens.push(tokens[idx]);
    idx++;
  }
  
  for (const token of extraTokens) {
    const dynCheck = parseDynamic(token);
    if (dynCheck) {
      dynamic = dynCheck;
      continue;
    }
    
    const artCheck = parseArticulation(token);
    if (artCheck) {
      articulation = artCheck;
      continue;
    }
    
    const guitarTech = parseGuitarTechnique(token);
    if (guitarTech) {
      technique = guitarTech;
      continue;
    }
    
    const pianoTech = parsePianoTechnique(token);
    if (pianoTech) {
      technique = pianoTech;
      continue;
    }
  }
  
  return {
    event: createChord(pitches, duration, isDotted, false, false, lineNum, dynamic, articulation, technique),
    nextIdx: idx
  };
}

/**
 * Parses tokens within a measure
 */
function parseMeasureTokens(tokens, lineNum) {
  const events = [];
  let i = 0;
  
  while (i < tokens.length) {
    const token = tokens[i];
    
    // Skip measure delimiters
    if (token === '|') {
      i++;
      continue;
    }
    
    // Handle chord
    if (token === '[') {
      const result = parseChordEvent(tokens, i, lineNum);
      events.push(result.event);
      i = result.nextIdx;
      continue;
    }
    
    // Handle rest
    if (token === 'r') {
      const durationToken = tokens[i + 1];
      events.push(parseRestEvent(durationToken, lineNum));
      i += 2;
      continue;
    }
    
    // Handle tie
    if (i + 2 < tokens.length && tokens[i + 2] === '~') {
      // This is a note with a tie
      const note1 = parseNoteEvent(tokens[i], tokens[i + 1], lineNum);
      note1.tieStart = true;
      
      // Check if there's a following note
      if (i + 4 >= tokens.length) {
        throw new Error(`Incomplete tie at line ${lineNum}`);
      }
      
      const note2 = parseNoteEvent(tokens[i + 3], tokens[i + 4], lineNum);
      note2.tieEnd = true;
      
      // Validate that pitches match
      if (note1.pitch !== note2.pitch) {
        throw new Error(`Tie pitch mismatch: ${note1.pitch} ~ ${note2.pitch} at line ${lineNum}`);
      }
      
      events.push(note1);
      events.push(note2);
      i += 5; // Skip both notes and the tie
      continue;
    }
    
    // Handle regular note
    try {
      const pitch = parsePitch(token, lineNum);
      const durationToken = tokens[i + 1];
      
      // Collect extra tokens (dynamics, articulations) after duration
      const extraTokens = [];
      let j = i + 2;
      // Stop when we hit: measure delimiter, tie, another note/rest/chord
      while (j < tokens.length && tokens[j] !== '|' && tokens[j] !== '~' && 
             !tokens[j].match(/^[A-G][#b]?[0-8]$/) && tokens[j] !== 'r' && tokens[j] !== '[' && tokens[j] !== ']') {
        extraTokens.push(tokens[j]);
        j++;
      }
      
      events.push(parseNoteEvent(token, durationToken, lineNum, extraTokens));
      i = j;
    } catch (e) {
      throw new Error(`Unexpected token "${token}" at line ${lineNum}`);
    }
  }
  
  return events;
}

/**
 * Main parse function
 * Returns { success: true, ast, warnings } or { success: false, error }
 */
export function parse(dslText) {
  try {
    const lines = dslText.split('\n');
    const metadata = {};
    const measures = [];
    const warnings = [];
    
    let inBody = false;
    let currentMeasureTokens = [];
    let measureStartLine = null;
    
    for (let lineNum = 1; lineNum <= lines.length; lineNum++) {
      let line = lines[lineNum - 1].trim();
      
      // Skip empty lines
      if (!line) {
        continue;
      }
      
      // Skip comment-only lines
      if (line.startsWith('//')) {
        continue;
      }
      
      // Try to parse as metadata if we haven't started the body yet
      if (!inBody) {
        const meta = parseMetadata(line);
        if (meta) {
          // Validate and store metadata
          if (meta.key === 'tempo') {
            const tempo = parseInt(meta.value, 10);
            if (isNaN(tempo) || tempo <= 0) {
              throw new Error(`Invalid tempo value: ${meta.value} at line ${lineNum}`);
            }
            metadata.tempo = tempo;
          } else if (meta.key === 'meter') {
            try {
              parseTimeSig(meta.value);
              metadata.meter = meta.value;
            } catch (e) {
              throw new Error(`Invalid meter value: ${meta.value} at line ${lineNum}`);
            }
          } else if (meta.key === 'key') {
            metadata.key = meta.value;
          } else if (meta.key === 'title') {
            metadata.title = meta.value;
          } else if (meta.key === 'instrument') {
            metadata.instrument = meta.value;
          } else if (meta.key === 'composer') {
            metadata.composer = meta.value;
          } else {
            warnings.push(`Unknown metadata key: ${meta.key} at line ${lineNum}`);
          }
          continue;
        }
      }
      
      // If we reach here, we're in the body
      inBody = true;
      
      // Tokenize the line
      const tokens = tokenizeLine(line);
      
      if (tokens.length === 0) {
        continue;
      }
      
      // Track measure boundaries
      let hasMeasureDelimiter = tokens.includes('|');
      
      if (hasMeasureDelimiter) {
        if (measureStartLine === null) {
          measureStartLine = lineNum;
        }
        
        currentMeasureTokens.push(...tokens);
        
        // Check if we have a complete measure (starts and ends with |)
        const firstPipe = currentMeasureTokens.indexOf('|');
        const lastPipe = currentMeasureTokens.lastIndexOf('|');
        
        if (firstPipe !== -1 && lastPipe !== -1 && firstPipe !== lastPipe) {
          // Extract tokens between first and last pipe
          const measureTokens = currentMeasureTokens.slice(firstPipe + 1, lastPipe);
          
          if (measureTokens.length > 0) {
            const events = parseMeasureTokens(measureTokens, measureStartLine);
            const measure = createMeasure(events);
            
            // Validate measure duration if we have a time signature
            if (metadata.meter) {
              const validation = validateMeasureDuration(measure, metadata.meter);
              if (!validation.valid) {
                warnings.push(`${validation.message} at line ${measureStartLine}`);
              }
            }
            
            measures.push(measure);
          }
          
          // Reset for next measure
          currentMeasureTokens = [];
          measureStartLine = null;
        }
      } else {
        // No measure delimiter on this line - accumulate tokens
        if (measureStartLine === null) {
          measureStartLine = lineNum;
        }
        currentMeasureTokens.push(...tokens);
      }
    }
    
    // Handle any remaining tokens (measure without closing |)
    if (currentMeasureTokens.length > 0) {
      const firstPipe = currentMeasureTokens.indexOf('|');
      if (firstPipe !== -1) {
        const measureTokens = currentMeasureTokens.slice(firstPipe + 1);
        if (measureTokens.length > 0) {
          const events = parseMeasureTokens(measureTokens, measureStartLine);
          const measure = createMeasure(events);
          
          if (metadata.meter) {
            const validation = validateMeasureDuration(measure, metadata.meter);
            if (!validation.valid) {
              warnings.push(`${validation.message} at line ${measureStartLine}`);
            }
          }
          
          measures.push(measure);
        }
      }
    }
    
    if (measures.length === 0) {
      throw new Error('No measures found in DSL');
    }
    
    const ast = createScore(metadata, measures);
    
    return {
      success: true,
      ast,
      warnings
    };
    
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Unknown parsing error'
    };
  }
}

