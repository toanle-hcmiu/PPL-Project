# 🎵 MusicDSL - Browser-Based Music Notation

A complete music notation system that lets you write music in a simple text format (DSL), render it as professional sheet music, and play it back with expression.

## ✨ Features

### Core Features
- **Simple DSL Syntax**: Write music using human-friendly text format
- **Professional Rendering**: Beautiful sheet notation with VexFlow
- **Expressive Playback**: Hear your compositions with Tone.js
- **Offline-First**: Works completely in the browser, no server required

### Musical Elements
- **Notes & Chords**: Single notes, chords, rests, dotted notes, tied notes
- **Dynamics**: 8 levels (ppp, pp, p, mp, mf, f, ff, fff)
- **Articulations**: Staccato (.), accent (>), fermata (^), tenuto (-), marcato (v)
- **Instruments**: Piano, organ, strings, brass presets
- **Time & Key Signatures**: Support for various meters and keys

### Tools & Export
- **Speed Control**: Adjust playback speed (50% - 200%)
- **Export Formats**: SVG, PNG, PDF, MIDI
- **10 Example Songs**: Ready-to-play compositions
- **Real-time Preview**: Instant notation rendering

---

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

---

## 📝 DSL Syntax Guide

### Basic Structure

Every MusicDSL composition has two parts:

1. **Metadata** (optional) - Information about the piece
2. **Music Body** - The actual notes and measures

### Complete Example

```
// Expressive melody with all features
title: My Composition
composer: Your Name
instrument: strings
tempo: 100
meter: 4/4
key: C

// Soft beginning
| C4 q pp D4 q p E4 q mp . F4 q mf |

// Loud climax with accents
| G4 q f > A4 q ff > B4 q fff C5 q fff ^ |

// Chord progression
| [C4 E4 G4] w pp |
```

### Metadata Fields

| Field | Description | Default | Example |
|-------|-------------|---------|---------|
| `title` | Title of composition | Untitled | `title: My Song` |
| `composer` | Composer name | - | `composer: John Doe` |
| `instrument` | Playback instrument | piano | `instrument: strings` |
| `tempo` | Beats per minute | 120 | `tempo: 100` |
| `meter` | Time signature | 4/4 | `meter: 3/4` |
| `key` | Key signature | C | `key: G` |

### Notes

**Format**: `PITCH DURATION [DYNAMIC] [ARTICULATION]`

#### Pitch Notation
- **Note names**: `C`, `D`, `E`, `F`, `G`, `A`, `B`
- **Sharps**: Add `#` (e.g., `C#4`, `F#5`)
- **Flats**: Add `b` (e.g., `Bb3`, `Eb4`)
- **Octave**: 0-8 (C4 is middle C)

#### Duration Symbols

| Symbol | Name | Duration |
|--------|------|----------|
| `w` | Whole | 4 beats |
| `h` | Half | 2 beats |
| `q` | Quarter | 1 beat |
| `8` | Eighth | 1/2 beat |
| `16` | Sixteenth | 1/4 beat |
| `q.` | Dotted quarter | 1.5 beats |
| `h.` | Dotted half | 3 beats |

**Examples**:
```
C4 q      // Middle C, quarter note
D#4 h     // D sharp, half note
Bb3 8     // B flat, eighth note
G5 q.     // G, dotted quarter
```

### Rests

Use `r` followed by duration:

```
r q       // Quarter rest
r h       // Half rest
r w       // Whole rest
```

### Chords

Enclose multiple pitches in brackets:

```
[C4 E4 G4] h        // C major chord, half note
[D4 F#4 A4] q       // D major chord, quarter
[C4 Eb4 G4 Bb4] w   // C7 chord, whole note
```

### Ties

Connect notes with `~`:

```
C4 q ~ C4 q         // Two tied quarters = half note
G4 h ~ G4 h         // Two tied halves = whole note
```

### Measures

Delimit measures with `|`:

```
| C4 q D4 q E4 q F4 q |
| G4 h A4 h |
| [C4 E4 G4] w |
```

### Dynamics (Volume)

Add after duration to control volume:

| Symbol | Name | Volume |
|--------|------|--------|
| `ppp` | Pianississimo | Very very soft |
| `pp` | Pianissimo | Very soft |
| `p` | Piano | Soft |
| `mp` | Mezzo-piano | Moderately soft |
| `mf` | Mezzo-forte | Moderately loud |
| `f` | Forte | Loud |
| `ff` | Fortissimo | Very loud |
| `fff` | Fortississimo | Very very loud |

**Example**:
```
| C4 q pp D4 q p E4 q mf F4 q ff |
```

### Articulations (Expression)

Add after duration to modify how notes are played:

| Symbol | Name | Effect |
|--------|------|--------|
| `.` | Staccato | Short, detached (50% duration) |
| `>` | Accent | Emphasized (30% louder) |
| `^` | Fermata | Hold longer (150% duration) |
| `-` | Tenuto | Full value, sustained |
| `v` | Marcato | Stressed (20% louder) |

**Example**:
```
| C4 q . D4 q > E4 q - F4 q ^ |
```

### Combining Features

You can combine dynamics and articulations:

```
| C4 q pp . D4 q p > E4 q mf - F4 q ff ^ |
```

### Instruments

Choose from 4 instrument presets:

- **`piano`** (default) - Bright, percussive
- **`organ`** - Sustained, smooth
- **`strings`** - Warm, expressive
- **`brass`** - Bold, punchy

**Example**:
```
instrument: strings
```

### Comments

Use `//` for comments:

```
// This is a comment
| C4 q |  // Inline comment
```

---

## 🎼 Complete Examples

### Example 1: Simple Melody

```
title: Simple Melody
instrument: piano
tempo: 120
meter: 4/4
key: C

| C4 q D4 q E4 q F4 q |
| G4 h E4 h |
| F4 q E4 q D4 q C4 q |
| C4 w |
```

### Example 2: Expressive Piece

```
title: Expressive Song
instrument: strings
tempo: 90
meter: 4/4
key: G

// Soft opening
| G4 q p D4 q E4 q mp F#4 q |

// Building intensity
| G4 q. mf > A4 8 B4 q C5 q |

// Climax
| B4 q f A4 q G4 q mp . F#4 q |

// Peaceful ending
| G4 h. pp ^ r q |
```

### Example 3: Chord Progression

```
title: Chord Study
instrument: organ
tempo: 80
meter: 4/4

| [C4 E4 G4] w mf |
| [D4 F4 A4] w |
| [E4 G4 B4] w |
| [C4 E4 G4] w pp ^ |
```

---

## 🎹 User Interface

### Editor Panel (Left)
- **DSL Editor**: Type your music
- **Example Selector**: Load pre-made examples
- **🎼 Render**: Convert DSL to notation
- **▶️ Play**: Hear your music
- **⏹️ Stop**: Stop playback
- **Speed Slider**: Adjust tempo (50% - 200%)

### Notation Panel (Right)
- **Music Notation**: Visual sheet music
- **💾 SVG**: Export as vector graphics
- **🖼️ PNG**: Export as image
- **📄 PDF**: Export as print-ready PDF
- **🎹 MIDI**: Export as MIDI file

---

## 📚 Reference Tables

### All Duration Values

| Symbol | Name | Beats (4/4) | With Dot |
|--------|------|-------------|----------|
| `w` | Whole | 4.0 | 6.0 |
| `h` | Half | 2.0 | 3.0 |
| `q` | Quarter | 1.0 | 1.5 |
| `8` | Eighth | 0.5 | 0.75 |
| `16` | Sixteenth | 0.25 | 0.375 |
| `32` | Thirty-second | 0.125 | 0.1875 |

### Complete Dynamics Scale

```
ppp → pp → p → mp → mf → f → ff → fff
(quietest)                    (loudest)
```

### Common Time Signatures

- `4/4` - Common time (4 quarter notes per measure)
- `3/4` - Waltz time (3 quarter notes per measure)
- `2/4` - March time (2 quarter notes per measure)
- `6/8` - Compound time (6 eighth notes per measure)

### Key Signatures Supported

**Major Keys**: C, G, D, A, E, B, F#, C#, F, Bb, Eb, Ab, Db, Gb, Cb

**Use sharps or flats as appropriate**: `key: F#` or `key: Bb`

---

## 🛠️ Technology Stack

- **[VexFlow](https://www.vexflow.com/)** - Music notation rendering (v4.2.3)
- **[Tone.js](https://tonejs.github.io/)** - Audio synthesis and playback (v14.7.77)
- **[Vite](https://vitejs.dev/)** - Fast build tool and dev server
- **[jsPDF](https://github.com/parallax/jsPDF)** - PDF generation

---

## 💡 Tips & Tricks

1. **Start Simple**: Begin with basic melodies before adding dynamics
2. **Use Examples**: Load examples to learn syntax quickly
3. **Comments**: Use `//` to annotate your compositions
4. **Test Often**: Click Render frequently to catch errors early
5. **Layer Expression**: Add dynamics and articulations gradually
6. **Export Early**: Save your work as SVG/PDF regularly
7. **Speed Control**: Slow down playback to hear details

---

## 🐛 Troubleshooting

### Parse Errors

**"Invalid pitch"**
- Check note names (A-G only)
- Include octave number (e.g., `C4` not `C`)
- Sharp/flat syntax: `F#4` or `Bb3`

**"Missing duration"**
- Every note needs a duration: `C4 q` not `C4`

**"Measure duration mismatch"**
- Count beats carefully
- 4/4 time = 4 quarter notes per measure
- Use rests to fill measures

### Playback Issues

**No sound**
- Click Render before Play
- Check browser audio permissions
- Try adjusting speed slider

**Wrong pitch**
- Check octave numbers (C4 = middle C)
- Verify sharp/flat symbols

---

## 📖 Learning Path

1. **Beginner**: Basic notes and rests
2. **Intermediate**: Chords and dotted notes
3. **Advanced**: Dynamics and articulations
4. **Expert**: Complex multi-measure pieces with full expression

---

## 🎓 Example Library

The app includes 10 curated examples:

1. Simple Melody
2. Dynamics Demo
3. Articulations Demo
4. Expressive Strings
5. Ode to Joy
6. C Major Scale
7. Chord Progression
8. Mary Had a Little Lamb
9. Twinkle Twinkle Little Star
10. Mixed Features

Access via the dropdown menu!

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

## 🎉 Start Creating!

Open the app, select an example, and start making music!

```bash
npm run dev
```

**Happy composing!** 🎵
