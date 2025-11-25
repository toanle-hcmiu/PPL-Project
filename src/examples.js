/**
 * Example MusicDSL compositions
 */

export const examples = [
  {
    title: 'Simple Melody',
    dsl: `// Simple Melody
title: Simple Melody
instrument: piano
tempo: 120
meter: 4/4
key: C

| C4 q D4 q E4 q F4 q |
| G4 h r h |
| [C4 E4 G4] w |`
  },
  
  {
    title: 'Dynamics Demo',
    dsl: `// Dynamics Demonstration
title: Dynamics Demo
instrument: piano
tempo: 100
meter: 4/4
key: C

| C4 q pp D4 q p E4 q mp F4 q mf |
| G4 q f A4 q ff B4 q fff C5 q fff |
| B4 q ff A4 q f G4 q mf F4 q mp |
| E4 q p D4 q pp C4 h pp |`
  },
  
  {
    title: 'Articulations Demo',
    dsl: `// Articulation Styles
title: Articulations
instrument: piano
tempo: 120
meter: 4/4
key: C

| C4 q . D4 q . E4 q . F4 q . |
| G4 q > A4 q > B4 q > C5 q > |
| B4 q - A4 q - G4 q - F4 q - |
| E4 h ^ r h |`
  },
  
  {
    title: 'Expressive Strings',
    dsl: `// Expressive melody with strings
title: Lyrical Strings
instrument: strings
tempo: 80
meter: 4/4
key: D

| D4 q p E4 q F#4 q mp G4 q |
| A4 q. mf > B4 8 A4 q G4 q |
| F#4 q f D4 q E4 q mp F#4 q |
| D4 h. pp ^ r q |`
  },
  
  {
    title: 'Ode to Joy (Opening)',
    dsl: `// Ode to Joy - Ludwig van Beethoven
title: Ode to Joy
tempo: 120
meter: 4/4
key: C

| E4 q E4 q F4 q G4 q |
| G4 q F4 q E4 q D4 q |
| C4 q C4 q D4 q E4 q |
| E4 q. D4 8 D4 h |`
  },
  
  {
    title: 'C Major Scale',
    dsl: `// C Major Scale
title: C Major Scale
tempo: 100
meter: 4/4
key: C

| C4 q D4 q E4 q F4 q |
| G4 q A4 q B4 q C5 q |
| C5 q B4 q A4 q G4 q |
| F4 q E4 q D4 q C4 q |`
  },
  
  {
    title: 'Chords Progression',
    dsl: `// Common Chord Progression
title: Chord Progression
tempo: 80
meter: 4/4
key: C

| [C4 E4 G4] w |
| [A3 C4 E4] w |
| [F3 A3 C4] w |
| [G3 B3 D4] w |`
  },
  
  {
    title: 'Dotted Rhythms',
    dsl: `// Dotted Rhythm Example
title: Dotted Rhythms
tempo: 120
meter: 4/4
key: C

| C4 q. D4 8 E4 q F4 q |
| G4 h. r q |
| A4 q. B4 8 C5 q D5 q |
| C5 w |`
  },
  
  {
    title: 'Mary Had a Little Lamb',
    dsl: `// Mary Had a Little Lamb
title: Mary Had a Little Lamb
tempo: 120
meter: 4/4
key: C

| E4 q D4 q C4 q D4 q |
| E4 q E4 q E4 h |
| D4 q D4 q D4 h |
| E4 q G4 q G4 h |
| E4 q D4 q C4 q D4 q |
| E4 q E4 q E4 q E4 q |
| D4 q D4 q E4 q D4 q |
| C4 w |`
  },
  
  {
    title: 'Twinkle Twinkle Little Star',
    dsl: `// Twinkle Twinkle Little Star
title: Twinkle Twinkle
tempo: 100
meter: 4/4
key: C

| C4 q C4 q G4 q G4 q |
| A4 q A4 q G4 h |
| F4 q F4 q E4 q E4 q |
| D4 q D4 q C4 h |`
  },
  
  {
    title: 'Rests Example',
    dsl: `// Using Rests
title: Rests Example
tempo: 120
meter: 4/4
key: C

| C4 q r q E4 q r q |
| G4 h r h |
| C5 q r 8 B4 8 A4 q G4 q |
| F4 w |`
  },
  
  {
    title: 'Tied Notes',
    dsl: `// Tied Notes Example
title: Tied Notes
tempo: 100
meter: 4/4
key: C

| C4 q ~ C4 q E4 q G4 q |
| G4 h ~ G4 h |
| A4 q B4 q C5 h |
| C5 q ~ C5 q r h |`
  },
  
  {
    title: 'Mixed Example',
    dsl: `// Everything Together
title: Mixed Features
tempo: 110
meter: 4/4
key: G

| G4 q. A4 8 B4 q C5 q |
| [G4 B4 D5] h D5 q D5 q |
| E5 q ~ E5 q D5 q C5 q |
| B4 h r h |
| G4 q A4 q B4 q C5 q |
| [G4 B4 D5 G5] w |`
  },
  
  {
    title: 'Guitar Techniques Demo',
    dsl: `// Guitar playing techniques
title: Guitar Techniques
instrument: strings
tempo: 100
meter: 4/4
key: E

// Hammer-on and pull-off
| E4 q h A4 q p E4 q F#4 q |

// Slide and palm mute
| G4 q sl A4 q pm E4 q E4 q |

// Bend and vibrato
| B4 h b vib r h |

// Dead notes (percussive)
| E4 q x E4 q x E4 q x E4 q x |`
  },
  
  {
    title: 'Piano Techniques Demo',
    dsl: `// Advanced piano techniques
title: Piano Expression
instrument: piano
tempo: 90
meter: 4/4
key: C

// Arpeggio
| [C4 E4 G4] q arp [C4 E4 G4] q arp [C4 E4 G4] q arp [C4 E4 G4] q arp |

// Pedal sustain
| C4 q ped E4 q G4 q C5 q |

// Grace notes and trill
| E5 q grace D5 q tr C5 h |

// Glissando
| C4 q gliss G4 h r q |`
  },
  
  {
    title: 'Happy Birthday',
    dsl: `// Happy Birthday to You
title: Happy Birthday
instrument: piano
tempo: 120
meter: 3/4
key: C

// First phrase
| C4 8 mp C4 8 D4 q C4 q |
| F4 q E4 h |

// Second phrase
| C4 8 C4 8 D4 q C4 q |
| G4 q F4 h |

// Third phrase - higher
| C4 8 mf C4 8 C5 q A4 q |
| F4 q E4 q D4 q |

// Final phrase
| Bb4 8 f Bb4 8 A4 q F4 q |
| G4 q F4 h ^ |`
  },
  
  {
    title: 'Jingle Bells',
    dsl: `// Jingle Bells Chorus
title: Jingle Bells
instrument: piano
tempo: 140
meter: 4/4
key: F

// Jingle bells jingle bells
| E4 q mf E4 q E4 h |
| E4 q E4 q E4 h |

// Jingle all the way
| E4 q G4 q C4 q. D4 8 |
| E4 w |

// Oh what fun it is to ride
| F4 q F4 q F4 q. F4 8 |
| F4 q E4 q E4 q E4 8 E4 8 |

// In a one horse open sleigh
| E4 q D4 q D4 q E4 q |
| D4 h G4 h |`
  },
  
  {
    title: 'Für Elise',
    dsl: `// Für Elise - Beethoven (Opening)
title: Für Elise
composer: Beethoven
instrument: piano
tempo: 72
meter: 3/8
key: C

// Famous opening motif
| E5 16 p Eb5 16 E5 16 Eb5 16 E5 16 B4 16 |
| D5 16 C5 16 A4 q r 16 |

// Second phrase
| C4 16 E4 16 A4 16 B4 q r 16 |
| E4 16 Ab4 16 B4 16 C5 q r 16 |

// Repeat motif with expression
| E4 16 mp E5 16 Eb5 16 E5 16 Eb5 16 E5 16 |
| B4 16 D5 16 C5 16 A4 h |`
  },
  
  {
    title: 'Canon in D',
    dsl: `// Canon in D - Pachelbel (Simplified)
title: Canon in D
composer: Pachelbel
instrument: strings
tempo: 60
meter: 4/4
key: D

// Bass line pattern
| D4 q p A3 q B3 q F#3 q |
| G3 q D3 q G3 q A3 q |

// Melody entrance
| F#5 h mp E5 h |
| D5 h Db5 h |
| B4 h A4 h |
| B4 h Db5 h |

// Second voice
| D5 q mf F#5 q E5 q D5 q |
| Db5 q B4 q A4 q G4 q |
| F#4 q G4 q A4 q B4 q |
| A4 w pp ^ |`
  }
];


