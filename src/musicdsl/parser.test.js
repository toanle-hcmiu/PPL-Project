/**
 * Basic tests for the DSL parser
 * These can be run manually or with a test runner
 */

import { parse } from './parser.js';
import { parseDuration, DURATION_VALUES } from './ast.js';

/**
 * Test helper function
 */
function assert(condition, message) {
  if (!condition) {
    throw new Error(`Test failed: ${message}`);
  }
  console.log(`✓ ${message}`);
}

/**
 * Run all parser tests
 */
export function runParserTests() {
  console.log('Running parser tests...\n');
  
  // Test 1: Simple note parsing
  try {
    const result1 = parse('tempo: 120\n| C4 q |');
    assert(result1.success, 'Simple note parses successfully');
    assert(result1.ast.measures.length === 1, 'One measure created');
    assert(result1.ast.measures[0].events.length === 1, 'One event in measure');
    assert(result1.ast.measures[0].events[0].type === 'note', 'Event is a note');
    assert(result1.ast.measures[0].events[0].pitch === 'C4', 'Pitch is C4');
  } catch (e) {
    console.error('Test 1 failed:', e);
  }
  
  // Test 2: Multiple notes
  try {
    const result2 = parse('tempo: 100\n| C4 q D4 q E4 q F4 q |');
    assert(result2.success, 'Multiple notes parse successfully');
    assert(result2.ast.measures[0].events.length === 4, 'Four events in measure');
  } catch (e) {
    console.error('Test 2 failed:', e);
  }
  
  // Test 3: Rest parsing
  try {
    const result3 = parse('tempo: 120\n| C4 q r q |');
    assert(result3.success, 'Rest parses successfully');
    assert(result3.ast.measures[0].events[1].type === 'rest', 'Second event is a rest');
  } catch (e) {
    console.error('Test 3 failed:', e);
  }
  
  // Test 4: Chord parsing
  try {
    const result4 = parse('tempo: 120\n| [C4 E4 G4] q |');
    assert(result4.success, 'Chord parses successfully');
    assert(result4.ast.measures[0].events[0].type === 'chord', 'Event is a chord');
    assert(result4.ast.measures[0].events[0].pitches.length === 3, 'Chord has 3 pitches');
  } catch (e) {
    console.error('Test 4 failed:', e);
  }
  
  // Test 5: Dotted notes
  try {
    const result5 = parse('tempo: 120\n| C4 q. |');
    assert(result5.success, 'Dotted note parses successfully');
    assert(result5.ast.measures[0].events[0].dotted === true, 'Note is dotted');
  } catch (e) {
    console.error('Test 5 failed:', e);
  }
  
  // Test 6: Metadata parsing
  try {
    const result6 = parse('title: Test\ntempo: 100\nmeter: 3/4\nkey: G\n| C4 q |');
    assert(result6.success, 'Metadata parses successfully');
    assert(result6.ast.metadata.title === 'Test', 'Title is correct');
    assert(result6.ast.metadata.tempo === 100, 'Tempo is correct');
    assert(result6.ast.metadata.meter === '3/4', 'Meter is correct');
    assert(result6.ast.metadata.key === 'G', 'Key is correct');
  } catch (e) {
    console.error('Test 6 failed:', e);
  }
  
  // Test 7: Invalid pitch
  try {
    const result7 = parse('tempo: 120\n| X4 q |');
    assert(!result7.success, 'Invalid pitch is rejected');
  } catch (e) {
    console.error('Test 7 failed:', e);
  }
  
  // Test 8: Duration parsing
  try {
    assert(parseDuration('q') === 0.25, 'Quarter note duration is 0.25');
    assert(parseDuration('h') === 0.5, 'Half note duration is 0.5');
    assert(parseDuration('w') === 1.0, 'Whole note duration is 1.0');
    assert(parseDuration('q.') === 0.375, 'Dotted quarter is 0.375');
  } catch (e) {
    console.error('Test 8 failed:', e);
  }
  
  // Test 9: Multiple measures
  try {
    const result9 = parse('tempo: 120\n| C4 q | | D4 q |');
    assert(result9.success, 'Multiple measures parse successfully');
    assert(result9.ast.measures.length === 2, 'Two measures created');
  } catch (e) {
    console.error('Test 9 failed:', e);
  }
  
  // Test 10: Tied notes
  try {
    const result10 = parse('tempo: 120\n| C4 q ~ C4 q |');
    assert(result10.success, 'Tied notes parse successfully');
    assert(result10.ast.measures[0].events[0].tieStart === true, 'First note has tieStart');
    assert(result10.ast.measures[0].events[1].tieEnd === true, 'Second note has tieEnd');
  } catch (e) {
    console.error('Test 10 failed:', e);
  }
  
  console.log('\nAll parser tests completed!');
}

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runParserTests();
}

