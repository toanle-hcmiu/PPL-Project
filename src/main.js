/**
 * Main entry point for MusicDSL application
 */

import { MusicDSLUI } from './musicdsl/ui.js';
import { examples } from './examples.js';

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const ui = new MusicDSLUI();
  ui.initialize();
  ui.setExamples(examples);
  
  // Handle cleanup on page unload
  window.addEventListener('beforeunload', () => {
    ui.dispose();
  });
  
  console.log('MusicDSL Editor initialized');
});

