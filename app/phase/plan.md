# Phase • Interactive browser synthesizer

The flagship concept offers a quick piece of music to a curious listener, then lets them write a melody and keep a local audio file. The page links back to the portfolio and labels the concept. Only the portfolio owner’s LinkedIn profile handles inquiries. No account, external samples, or streaming claims.

## Composition

A near-black mixing desk with narrow rules, a cool periwinkle active color, and luminous white type. A clean geometric grotesk contrasts with tiny spaced instrument legends. A twelve-column desktop grid becomes a compact vertical instrument on phones. The oversize hero draws from product photography’s edge lighting, the instrument from the precision of music hardware, and the guide from printed liner notes. The alternating full-width and split sections share a continuous playback state.

## Motion and visitor path on /phase

Each section has its own scoped GSAP treatment. On small screens keep natural flow and fit motion to the available space. Check via Chromium time-separated observations, reverse scroll, and resize.

|Section|Visitor job, layout and next step|Recipe and timing|
|---|---|---|
|#intro|Hear a demo beside a chrome sound sculpture, or jump to the studio|M049 / M025 load, title settles upward 20px over .75s and sculpture settles from a slight tilt over 1.3s. The 16-step dial swings into place over 1.65s|
|#sounds|Choose a musical starting point in the preset bank|M063 SVG spectrum swells from a narrow band to full height as top passes 95%–40% of viewport|
|#keys|Audition notes on an octave of keys|M010 octave assembles from staggered 9px offsets in .7s on entry|
|#steps|Write a loop by switching pitches in a step editor|M031 columns expand to full height over .55s on entry|
|#tone|Change the timbre with synthesis controls beside an oscillator plot|M016 plot lines draw over 95%–45% viewport scroll|
|#time|Adjust playback speed and pulse using the transport|M017 timing marks extend in .6s on entry|
|#export|Save a loop as a rendered WAV file|M081 rule draws across the file summary over .8s on entry, vinyl turns 36 degrees into place over 1.25s|
|#guide|Find keyboard, audio, and data help|M002 stagger underline reveals under the disclosure rows over .8s on entry, signal expands to full size over .84s|

## Art and technical checks

An original procedural mesh bends a ring into a traveling wave. View-space normals sample a mathematical environment of pearl, blue and lavender light. A compact CPU rasterizer projects the surface to a transparent Canvas, with an inline SVG fallback and bounded resolution. The displayed surface settles into its final shape, and changes color/tone when the listener chooses a new preset. Idle scenes stop drawing after the entrance. The waveform plot explains the selected oscillator and a spectrum marks each sound. Controls live outside artwork.

Build the sculpture first, then the Web Audio scheduler and offline export, editor controls, responsive styling, and scroll timelines. Verify the demo, preset changes, keyboard, step editing, controls, export, navigation, responsive widths, and cleanup before release.

## Second edition

Study the tactile sequencing and landmark controls in [Teenage Engineering’s field system](https://teenage.engineering/products/field-system), and the mapping between music frequencies and geometry in [Codrops’ audio study](https://tympanus.net/codrops/2023/12/19/creating-audio-reactive-visuals-with-dynamic-particles-in-three-js/). Apply these principles to the existing instrument, with custom geometry and no copied assets.

- Arrival and playback. A radial instrument scale, glowing spectrum and flowing chrome form occupy the hero. The physical mesh ripples with measured frequency energy during playback. The spectrum reads actual audio, while the preset preview shows the sequence at rest. The reflective material responds to pointer travel. Keep the software renderer as an offline and low-capability fallback, and use the existing static sculpture for sharing and the homepage. Rendering stops off screen or when idle.
- Presets, keyboard and step editor. Give each sound an identifying color and a signal signature. Add physical key detail, illuminated step markers and a more precise grid. Keep shortcuts and labeled controls available at phone widths.
- Mixer, export and guide. Add fine instrument graticules, tactile sliders, and a vinyl label printed with the current patch. Cue its entrance on scroll, then spin the vinyl only during playback. Retain the guide as an easy-to-scan booklet with keyboard-friendly disclosures.
- Recheck the renderer, depth, frequency response, interactions and readability at 320, 390, 768 and 1440 pixels. Verify static art fallback, no sound on entry, loop output, keyboard shortcuts and clean shutdown.

## Listening room

Keep a single synth and an uninterrupted loop when the listener opens a larger view of the instrument. Use a native dialog for focus containment, Escape and return to the originating button. A real time-domain trace comes from the same Web Audio analyser as the spectrum. There is no microphone or media request. The dialog follows the chosen preset, tempo and edits. Entering the room does not start playback.

| Reference reviewed | Original application |
| --- | --- |
| [Aceternity background beams](https://ui.aceternity.com/components/background-beams) | Draw a curving bundle of score lines. Short packets enter along the lines, then follow user-requested playback. |
| [Magic UI shine border](https://magicui.design/docs/components/shine-border) | Travel once around the chosen preset and light the recording sleeve to show successful selection or export. |
| [21st visualizer](https://21st.dev/%40ebnsina/components/visualizer/wave) | Sample the musical output at 30 Hz and trace its waveform across the listening room. |
| [MotionSites](https://motionsites.ai/) | Separate the 3D listening experience from the editing controls, using a simple immersive view. |

Retain the existing eight section timelines. Add entrance strokes over 2.4 seconds, playback progress through the sixteen-step pattern, illuminated playback on the mixer and a compact keyboard guide. Animate the dialog's dial and transport into position on entry. Test desktop, tablet and touch-size composition, Escape and focus return, silent entry, real waveform, shared playback, tempo edits and export. Keep real buttons outside the visualizations. Idle artwork settles without a repeating loop.

## Studio lights edition

Review [designs.here’s component source](https://github.com/designs-here/designs.here/blob/main/src/data/designs.ts) and [the background recipes](https://github.com/designs-here/designs.here/blob/main/src/data/backgrounds.ts). Adapt their public patterns to a real browser instrument. Keep every new control outside the artwork.

| Designs.here slugs | Phase treatment |
| --- | --- |
| horizon-grid, dither-button | Light a receding stage beneath the reflective instrument and bring it into focus over 1.85 s in the entrance timeline. A halftone edge sweeps away from the main play and download buttons. |
| status-island, dot-matrix | On playback, expand the header stop control with a 5 × 5 pattern showing recent pitches. Collapse the plate when playback stops. |
| ridgelines | Give the sound bank three layered landscapes shaped by the selected melodic intervals. The spectrum timeline raises them as the visitor approaches. |
| key-chip, toggle, progress-bar | Put physical shortcut keys above each key name. Let people switch from playing freely to writing notes into the grid, one note or rest per press. Mark progress through the sixteen steps, allow undoing the take and keep the result when writing ends. |
| slider, segmented-control | Build tactile numbered faders with a fine scale. Use a segmented set of native radios with waveform icons to switch oscillator shapes with a click or arrow keys. |
| accordion, footer-glow | Reveal each help answer beneath a turning chevron. Finish in a low wash of the chosen sound colour and link to the portfolio owner on LinkedIn. |

Eliminate idle motion. Check the stage at phone, tablet and wide widths, plus the listening room and the writing flow. Test writing repeated notes, rests, undo, changing sounds and resetting the grid. Confirm audio remains opt-in and the downloadable WAV matches the chosen tempo.

## Three voices in light

[Arturia’s Pigments](https://www.arturia.com/products/software-instruments/pigments/overview) pairs sound design with visual feedback. Map the three Phase voices to three silhouettes, from a copper rosette through a cyan folded triangle to a lavender ripple. Keep those identities on the keys, score, studio lights and record. [Ableton Move’s editing guide](https://www.ableton.com/en/move/manual/) shows how copying a bar helps build a loop. Bring that idea into this two-bar sequencer with a visible first-bar repeat command and undo.

| Area | New interaction and motion |
| --- | --- |
| Arrival | A silent, scoped entrance opens on Velvet, moves to Cascade at 1.35 s and settles into Aurora after 2.8 s. Morph the actual metal surface and travel the stage lighting, dial, title and player together. Finish within five seconds. A full exit and re-entry restarts the show until the user takes over. Preserve the editorial state and never create audio on arrival. |
| Sounds and keyboard | Add three distinct miniature skies and note-driven landscapes. Read back actual notes in a miniature piano roll above the keys. Keep rest markers, shortcut labels and the writing tools. |
| Sequencer | Give the two bars a dedicated strip to shift notes, repeat a bar or reverse the pattern. Offer a direct undo without resetting a sound. |
| Tone and time | Relate the faders to an envelope plot, timing subdivisions and echo reflections. Add tap tempo for the rhythm a visitor has in mind. |
| Export | Slide a printed sleeve behind the vinyl with a live version of the melody. Let musicians choose a single loop or a longer repeat in the WAV file. |
| Guide and credits | Lead from each answer directly to its relevant control. Finish with the creator’s own portfolio and a small LinkedIn invitation for website work from ₹499. |

Verify all three silhouettes and palettes on desktop and phones. Confirm the quiet entry, exit and re-entry, manual override, listening room, keyboard, grid edits, tap timing, repeated WAV samples, guide links, footer destinations and keyboard controls.
