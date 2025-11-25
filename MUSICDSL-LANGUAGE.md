# 🎵 MusicDSL Language Reference

Complete guide to writing music with MusicDSL.

---

## Table of Contents

1. [Introduction](#introduction)
2. [Basic Structure](#basic-structure)
3. [Metadata](#metadata)
4. [Notes](#notes)
5. [Durations](#durations)
6. [Rests](#rests)
7. [Chords](#chords)
8. [Measures](#measures)
9. [Ties](#ties)
10. [Dynamics](#dynamics)
11. [Articulations](#articulations)
12. [Guitar Techniques](#guitar-techniques)
13. [Piano Techniques](#piano-techniques)
14. [Comments](#comments)
15. [Complete Examples](#complete-examples)

---

## Introduction

MusicDSL is a simple text format for writing music. You type notes, and the system converts them into sheet music and plays them back.

**Example:**
```
title: My Song
tempo: 120

| C4 q D4 q E4 q F4 q |
```

This creates a measure with four quarter notes: C, D, E, F.

---

## Basic Structure

Every MusicDSL composition has two parts:

### 1. Metadata (Optional)
Information about your piece:
```
title: Song Name
composer: Your Name
instrument: piano
tempo: 120
meter: 4/4
key: C
```

### 2. Music Body (Required)
The actual notes:
```
| C4 q D4 q E4 q F4 q |
| G4 h r h |
```

---

## Metadata

Metadata goes at the top of your composition. Each line has a name and value separated by a colon.

### Available Metadata

| Field | What It Does | Default | Examples |
|-------|--------------|---------|----------|
| `title` | Name of your piece | Untitled | `title: Moonlight Sonata` |
| `composer` | Your name | - | `composer: John Smith` |
| `instrument` | Sound to use | piano | `instrument: strings` |
| `tempo` | Speed in BPM | 120 | `tempo: 90` |
| `meter` | Time signature | 4/4 | `meter: 3/4` |
| `key` | Key signature | C | `key: G` |

### Instruments

Choose from these sounds:
- **`piano`** - Bright, percussive piano sound (default)
- **`organ`** - Smooth, sustained organ sound
- **`strings`** - Warm string ensemble sound
- **`brass`** - Bold, punchy brass sound

### Tempo Guide

- **40-60** - Very slow (Largo)
- **60-80** - Slow (Adagio)
- **80-108** - Walking pace (Andante)
- **108-120** - Moderate (Moderato)
- **120-168** - Fast (Allegro)
- **168-240** - Very fast (Presto)

### Common Time Signatures

- **4/4** - Four beats per measure (most common)
- **3/4** - Three beats per measure (waltz time)
- **2/4** - Two beats per measure (march time)
- **6/8** - Six eighth notes per measure

---

## Notes

A note tells the system **what pitch** to play and **how long** to play it.

### Format

```
PITCH DURATION
```

**Example:** `C4 q` means "Play middle C as a quarter note"

### Pitch

A pitch has three parts:

1. **Note name**: `C`, `D`, `E`, `F`, `G`, `A`, or `B`
2. **Accidental** (optional): `#` for sharp, `b` for flat
3. **Octave number**: 0-8 (C4 is middle C)

### Examples

```
C4 q      // Middle C, quarter note
D#5 h     // D sharp (one octave up), half note
Bb3 8     // B flat (one octave down), eighth note
F#4 q     // F sharp at middle C level
Eb5 h     // E flat (one octave up)
```

### Octave Guide

```
C3 = Low C
C4 = Middle C (piano middle)
C5 = High C
C6 = Very high C
```

---

## Durations

Duration tells how long a note lasts.

### Duration Symbols

| Symbol | Name | Beats (in 4/4) |
|--------|------|----------------|
| `w` | Whole note | 4 beats |
| `h` | Half note | 2 beats |
| `q` | Quarter note | 1 beat |
| `8` | Eighth note | 1/2 beat |
| `16` | Sixteenth note | 1/4 beat |
| `32` | Thirty-second note | 1/8 beat |

### Dotted Notes

Add a dot (`.`) after the duration to make it 50% longer:

| Symbol | Name | Beats (in 4/4) |
|--------|------|----------------|
| `w.` | Dotted whole | 6 beats |
| `h.` | Dotted half | 3 beats |
| `q.` | Dotted quarter | 1.5 beats |
| `8.` | Dotted eighth | 0.75 beats |

### Examples

```
C4 w      // Whole note (4 beats)
D4 h      // Half note (2 beats)
E4 q      // Quarter note (1 beat)
F4 8      // Eighth note (half beat)
G4 q.     // Dotted quarter (1.5 beats)
A4 h.     // Dotted half (3 beats)
```

---

## Rests

A rest is silence. Use `r` followed by a duration.

### Format

```
r DURATION
```

### Examples

```
r w       // Whole rest (4 beats of silence)
r h       // Half rest (2 beats of silence)
r q       // Quarter rest (1 beat of silence)
r 8       // Eighth rest (half beat of silence)
r q.      // Dotted quarter rest (1.5 beats)
```

### In Context

```
| C4 q r q E4 q r q |        // Note, rest, note, rest
| G4 h r h |                  // Half note, half rest
```

---

## Chords

A chord plays multiple notes at the same time. Put the notes in square brackets.

### Format

```
[NOTE1 NOTE2 NOTE3] DURATION
```

### Examples

```
[C4 E4 G4] h          // C major chord, half note
[D4 F#4 A4] q         // D major chord, quarter note
[F4 A4 C5] w          // F major chord, whole note
[C4 Eb4 G4 Bb4] q     // C7 chord, quarter note
```

### Chord Progression Example

```
| [C4 E4 G4] w |              // C major
| [F4 A4 C5] w |              // F major
| [G4 B4 D5] w |              // G major
| [C4 E4 G4] w |              // Back to C major
```

---

## Measures

Measures organize your music into groups. Use the pipe symbol `|` to mark measure boundaries.

### Format

```
| NOTE1 NOTE2 NOTE3 |
```

### Examples

```
| C4 q D4 q E4 q F4 q |       // One measure, four quarter notes
| G4 h A4 h |                  // One measure, two half notes
| [C4 E4 G4] w |               // One measure, one whole note chord
```

### Multiple Measures

```
| C4 q D4 q E4 q F4 q |
| G4 q F4 q E4 q D4 q |
| C4 h E4 h |
| C4 w |
```

### Time Signature Rule

In 4/4 time, each measure must add up to 4 beats:
- ✅ `| C4 q D4 q E4 q F4 q |` (1+1+1+1 = 4 beats)
- ✅ `| C4 h D4 h |` (2+2 = 4 beats)
- ✅ `| C4 w |` (4 beats)
- ❌ `| C4 q D4 q |` (only 2 beats - incomplete!)

---

## Ties

A tie connects two notes of the same pitch, making them sound like one longer note. Use the tilde `~` symbol.

### Format

```
NOTE1 DURATION ~ NOTE1 DURATION
```

### Examples

```
C4 q ~ C4 q           // Two tied quarters = one half note
G4 h ~ G4 h           // Two tied halves = one whole note
E4 8 ~ E4 8 ~ E4 8    // Three tied eighths
```

### Why Use Ties?

Ties are useful for:
1. **Crossing bar lines**
   ```
   | C4 h ~ | C4 h |
   ```

2. **Creating unusual durations**
   ```
   C4 q ~ C4 8        // Quarter + eighth = unique duration
   ```

3. **Syncopation**
   ```
   | C4 8 C4 q ~ C4 8 |
   ```

---

## Dynamics

Dynamics control how loud or soft notes are played. Add dynamics after the duration.

### Format

```
NOTE DURATION DYNAMIC
```

### Dynamic Levels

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

### Examples

```
C4 q pp               // Very soft quarter note
D4 q p                // Soft quarter note
E4 q mf               // Medium loud quarter note
F4 q ff               // Very loud quarter note
```

### Gradual Changes

```
| C4 q pp D4 q p E4 q mp F4 q mf |     // Getting louder
| G4 q f A4 q mf B4 q mp C5 q p |       // Getting softer
```

### With Chords

```
[C4 E4 G4] w ff       // Loud chord
[F4 A4 C5] w pp       // Soft chord
```

---

## Articulations

Articulations change how notes are played. Add them after the duration.

### Format

```
NOTE DURATION ARTICULATION
```

### Articulation Marks

| Symbol | Name | Effect |
|--------|------|--------|
| `.` | Staccato | Short and detached |
| `>` | Accent | Emphasized and loud |
| `^` | Fermata | Hold longer than usual |
| `-` | Tenuto | Full, sustained value |
| `v` | Marcato | Stressed and separated |

### Examples

```
C4 q .                // Staccato - short and bouncy
D4 q >                // Accent - emphasized
E4 q -                // Tenuto - smooth and full
F4 q ^                // Fermata - hold extra long
G4 q v                // Marcato - stressed
```

### Musical Effects

**Staccato** - Light and bouncy:
```
| C4 q . D4 q . E4 q . F4 q . |
```

**Accent** - Strong emphasis:
```
| C4 q > r q C4 q > r q |
```

**Fermata** - Dramatic pause:
```
| C4 h E4 h ^ |
```

### Combining with Dynamics

```
C4 q pp .             // Very soft and staccato
D4 q ff >             // Very loud and accented
E4 q mf ^             // Medium loud with fermata
```

---

## Guitar Techniques

Special techniques for guitar-style playing. Add them after duration.

### Format

```
NOTE DURATION TECHNIQUE
```

### Available Techniques

| Symbol | Technique | What It Does |
|--------|-----------|--------------|
| `h` | Hammer-on | Ascending legato sound |
| `p` | Pull-off | Descending legato sound |
| `sl` | Slide | Glide smoothly between notes |
| `pm` | Palm mute | Dampened, muted sound |
| `b` | Bend | String bend effect |
| `vib` | Vibrato | Wavering pitch |
| `harm` | Harmonic | Bell-like overtone |
| `tr` | Trill | Rapid alternation |
| `t` | Tap | Finger tapping sound |
| `x` | Dead note | Percussive muted hit |

### Examples

**Hammer-on (ascending):**
```
| E4 q h A4 q |           // Hammer from E to A
```

**Pull-off (descending):**
```
| A4 q p E4 q |           // Pull from A to E
```

**Slide:**
```
| G4 q sl A4 q |          // Slide from G to A
```

**Palm mute (rhythm):**
```
| E4 q pm E4 q pm E4 q pm E4 q pm |
```

**Dead notes (percussion):**
```
| E4 8 x E4 8 x E4 8 x E4 8 x |
```

**Bend and vibrato:**
```
| B4 h b vib |            // Bend with vibrato
```

### Rock Riff Example

```
instrument: strings
tempo: 140

| E4 q pm E4 q pm E4 8 pm E4 8 pm G4 q |
| A4 q sl B4 q E4 q x E4 q x |
```

---

## Piano Techniques

Special techniques for piano playing. Add them after duration.

### Format

```
NOTE DURATION TECHNIQUE
```

### Available Techniques

| Symbol | Technique | What It Does |
|--------|-----------|--------------|
| `ped` | Pedal | Sustain pedal held |
| `arp` | Arpeggio | Notes rolled/broken |
| `gliss` | Glissando | Quick slide across keys |
| `tr` | Trill | Rapid alternation |
| `trem` | Tremolo | Rapid repetition |
| `grace` | Grace note | Quick ornamental note |
| `turn` | Turn | Ornamental figure |
| `mord` | Mordent | Quick ornamental trill |

### Examples

**Arpeggiated chord:**
```
[C4 E4 G4] q arp        // Roll the chord
```

**With pedal:**
```
| C4 q ped E4 q G4 q C5 q |
```

**Grace note:**
```
| E5 q grace D5 q |     // Quick grace before D
```

**Glissando:**
```
| C4 q gliss G4 h |     // Slide from C to G
```

**Trill:**
```
| D5 h tr |              // Rapid D-E-D-E
```

### Classical Style Example

```
instrument: piano
tempo: 80

| [C4 E4 G4] q arp [G3 B3 D4] q arp [F3 A3 C4] q arp [G3 B3 D4] q arp |
| C4 q ped E4 q G4 q C5 q |
| E5 q grace D5 q tr C5 h |
```

---

## Comments

Comments help you document your music. They're ignored by the system. Use `//` for comments.

### Format

```
// This is a comment
```

### Examples

**Line comment:**
```
// Introduction section
| C4 q D4 q E4 q F4 q |
```

**Inline comment:**
```
| G4 h r h |  // Half note G, then rest
```

**Section markers:**
```
// === VERSE ===
| C4 q D4 q E4 q F4 q |
| G4 h A4 h |

// === CHORUS ===
| [C4 E4 G4] w |
| [F4 A4 C5] w |
```

**Reminders:**
```
| E4 q ff > |  // TODO: Make this louder!
```

---

## Complete Examples

### Example 1: Simple Melody

```
title: Simple Tune
instrument: piano
tempo: 120
meter: 4/4
key: C

// First phrase
| C4 q D4 q E4 q F4 q |
| G4 h E4 h |

// Second phrase
| F4 q E4 q D4 q C4 q |
| C4 w |
```

---

### Example 2: With Dynamics

```
title: Expressive Song
instrument: strings
tempo: 90
meter: 4/4
key: G

// Soft opening
| G4 q p D4 q E4 q mp F#4 q |

// Building
| G4 q. mf > A4 8 B4 q C5 q |

// Climax
| B4 q f A4 q G4 q mp F#4 q |

// Ending
| G4 h. pp ^ r q |
```

---

### Example 3: Chord Progression

```
title: Harmony Study
instrument: organ
tempo: 80
meter: 4/4
key: C

// I - IV - V - I progression
| [C4 E4 G4] w mf |
| [F4 A4 C5] w |
| [G4 B4 D5] w f |
| [C4 E4 G4] w pp ^ |
```

---

### Example 4: Guitar Riff

```
title: Rock Riff
instrument: strings
tempo: 140
meter: 4/4
key: E

// Main riff with palm mute
| E4 q pm E4 q pm E4 8 pm E4 8 pm G4 q |
| A4 q sl B4 q pm E4 q pm E4 q |

// Accented power chords
| [E4 B4] q > [E4 B4] q > [G4 D5] q [A4 E5] q |

// Dead note rhythm
| E4 8 x E4 8 x E4 8 E4 8 x E4 q |
```

---

### Example 5: Piano Piece

```
title: Piano Etude
instrument: piano
tempo: 100
meter: 3/4
key: F

// Arpeggiated waltz
| [F4 A4 C5] q arp [F4 A4 C5] q arp [F4 A4 C5] q arp |
| [Bb4 D5 F5] q arp [Bb4 D5 F5] q arp [Bb4 D5 F5] q arp |

// Melodic line with pedal
| F5 q ped E5 q D5 q |
| C5 q. grace B4 8 A4 q |

// Ending with trill
| G4 q tr F4 h ^ |
```

---

### Example 6: Jazz Style

```
title: Jazz Swing
instrument: piano
tempo: 140
meter: 4/4
key: Bb

// Walking bass with chords
| Bb3 q [Bb4 D5 F5] q arp Bb3 q [Bb4 D5 F5] q |
| Eb3 q [Eb4 G4 Bb4] q arp Bb3 q [Bb4 D5 F5] q |

// Syncopated rhythm
| F4 8 f > r 8 [F4 A4 C5] q > r 8 F4 8 > r 8 |

// Ending with fermata
| [Bb3 Bb4 D5 F5] w ff ^ |
```

---

## Quick Reference

### Note Format
```
PITCH DURATION [DYNAMIC] [ARTICULATION] [TECHNIQUE]
```

### All Symbols At A Glance

**Durations:** `w` `h` `q` `8` `16` `32` (add `.` for dotted)

**Dynamics:** `ppp` `pp` `p` `mp` `mf` `f` `ff` `fff`

**Articulations:** `.` `>` `^` `-` `v`

**Guitar:** `h` `p` `sl` `pm` `b` `vib` `harm` `tr` `t` `x`

**Piano:** `ped` `arp` `gliss` `tr` `trem` `grace` `turn` `mord`

**Special:** `|` (measure) `~` (tie) `r` (rest) `[` `]` (chord) `//` (comment)

---

## Tips for Writing

1. **Start Simple** - Begin with basic notes before adding expression
2. **Count Beats** - Make sure each measure adds up correctly
3. **Use Comments** - Mark sections and leave notes for yourself
4. **Test Often** - Click Render frequently to catch mistakes early
5. **Build Gradually** - Add dynamics and techniques after notes work
6. **Listen** - Use playback to hear if it sounds right
7. **Save Your Work** - Export as SVG or PDF regularly

---

## Common Mistakes

### Missing Duration
❌ `C4` 
✅ `C4 q`

### Missing Octave
❌ `C q`
✅ `C4 q`

### Wrong Measure Length
❌ `| C4 q D4 q |` (only 2 beats in 4/4 time)
✅ `| C4 q D4 q E4 q F4 q |` (4 beats)

### Tied Notes Different Pitches
❌ `C4 q ~ D4 q` (can't tie different notes)
✅ `C4 q ~ C4 q` (same pitch)

### Comment Syntax
❌ `# This is wrong`
✅ `// This is correct`

---

## Next Steps

1. **Try the Examples** - Load examples from the dropdown menu
2. **Experiment** - Modify examples to learn the syntax
3. **Compose** - Write your own music!
4. **Share** - Export your creations as PDF or MIDI

---

**Happy composing!** 🎵

