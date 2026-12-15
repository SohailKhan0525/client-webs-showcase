# Phase • Interactive browser synthesizer

The flagship concept offers a quick piece of music to a curious listener, then lets them write a melody and keep a local audio file. The page links back to the portfolio and labels the concept. Only the portfolio owner’s LinkedIn profile handles inquiries. No account, external samples, or streaming claims.

## Composition

A near-black mixing desk with narrow rules, a cool periwinkle active color, and luminous white type. A clean geometric grotesk contrasts with tiny spaced instrument legends. A twelve-column desktop grid becomes a compact vertical instrument on phones. The oversize hero draws from product photography’s edge lighting, the instrument from the precision of music hardware, and the guide from printed liner notes. The alternating full-width and split sections share a continuous playback state.

## Motion and visitor path on /phase

Each section has its own scoped GSAP treatment. On small screens, keep natural flow and reduce travel. Reduced motion presents complete static geometry and preserves user-requested audio, controls, and playback indicators. Check via Chromium time-separated observations, reverse scroll, and resize.

|Section|Visitor job, layout and next step|Recipe and timing|
|---|---|---|
|#intro|Hear a demo beside a chrome sound sculpture, or jump to the studio|M049 / M025 load, title settles upward 20px over .75s and sculpture settles from a slight tilt over 1.3s|
|#sounds|Choose a musical starting point in the preset bank|M063 SVG spectrum swells from a narrow band to full height as top passes 95%–40% of viewport|
|#keys|Audition notes on an octave of keys|M010 octave assembles from staggered 9px offsets in .7s on entry|
|#steps|Write a loop by switching pitches in a step editor|M031 columns expand to full height over .55s on entry|
|#tone|Change the timbre with synthesis controls beside an oscillator plot|M016 plot lines draw over 95%–45% viewport scroll|
|#time|Adjust playback speed and pulse using the transport|M017 timing marks extend in .6s on entry|
|#export|Save a loop as a rendered WAV file|M081 rule draws across the file summary over .8s on entry|
|#guide|Find keyboard, audio, and data help|M002 stagger underline reveals under the disclosure rows over .8s on entry|

## Art and technical checks

An original procedural mesh bends a ring into a traveling wave. View-space normals sample a mathematical environment of pearl, blue and lavender light. A compact CPU rasterizer projects the surface to a transparent Canvas, with an inline SVG fallback and bounded resolution. The displayed surface settles into its final shape, and changes color/tone when the listener chooses a new preset. No continuous render loop. The waveform plot explains the selected oscillator and a spectrum marks each sound. Controls live outside artwork.

Build the sculpture first, then the Web Audio scheduler and offline export, editor controls, responsive styling, and scroll timelines. Verify the demo, preset changes, keyboard, step editing, controls, export, navigation, reduced motion, responsive widths, and cleanup before release.
