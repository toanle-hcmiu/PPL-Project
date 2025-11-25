/**
 * Simple test runner for MusicDSL parser
 * Run with: node src/test-runner.js
 */

import { runParserTests } from './musicdsl/parser.test.js';

console.log('MusicDSL Parser Tests\n');
console.log('='.repeat(50));
runParserTests();
console.log('='.repeat(50));

