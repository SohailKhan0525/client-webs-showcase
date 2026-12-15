# Phase verification

## Three voices in light

Verified in Chromium against an isolated Next development copy. The GPU test used WebGL2 via SwiftShader. A second run disabled WebGL to exercise the software renderer. The software path renders a still surface per voice while the stage, lighting and type continue to move.

- **Arrival.** Observed Velvet → Cascade → Aurora and zero audio contexts. After a full scroll out and back, the act changes landed at 1.366 s and 2.822 s from the restored Velvet state. Playing during the next Velvet opening held that preset beyond the end of the preview and created one audio context. The previous and next controls stepped through the three distinct metal forms. Stopping playback returned the controls to idle.
- **Layout.** Reviewed the stage and editing sections at 1366, 1080, 768, 390 and 320 CSS pixels. No page-level horizontal overflow appeared. At 390 px the listening room fitted in both dimensions and Escape returned focus to its launcher. The guide’s alternate launcher also returned focus on dismissal. No controls were inside the illustrations. Axe found no violations at 1366, 390 or 320 px.
- **Editing.** Switched presets, wrote two matching pitches and a rest, and restored the previous take. Verified both shift directions, reverse, undo, first-bar repeat, clear, undo clear, reset, keyboard grid navigation and note activation against the underlying step values. Arrow keys changed oscillator type and adjusting decay changed the plotted points. Two taps 500 ms apart produced 120 BPM.
- **Export.** At 120 BPM the one-, two- and four-repeat downloads contained 176400, 352800 and 705600 stereo frames respectively, at 44.1 kHz and 16 bits. Every repetition within each file matched the first loop byte for byte. Web Audio rendered each download separately.
- **Links.** A guide shortcut navigated to the keyboard. Confirmed the creator and LinkedIn anchors target the shared portfolio and profile. TypeScript passed.

Physical speakers and real phone hardware were outside this browser check. The timing measurements describe the tested browser run. Software-emulated GPU rendering under load can delay individual frames.


Tested 15 December 2026 in Chromium 158 through Python Playwright against the Next.js development server at /phase. Temporary browser screenshots were inspected during QA. These notes record the measured states.

## Studio lights edition

- Reviewed the horizon floor, three layered pitch landscapes, keyboard and waveform controls in Playwright Chromium at 1366, 768, 390 and 320 px. The document had no horizontal overflow. The floor extends beyond the section frame and is intentionally clipped at the edges. The listening dialog fit those widths, opened silently and restored focus to the opener on Escape. There were zero focusable elements inside artwork.
- Wrote two D4s and a rest, disarmed manually and restored the exact previous melody using Undo take. A separate pass with sixteen shortcut presses ended writing at 16/16, with all notes in the expected descending order. Undo restored the original notes again. Changing preset disarmed writing. Returning kept the previous edits, then Reset preset restored the starting pattern. The guide disclosure explained the same flow.
- ArrowRight on Sine selected Triangle. Switching to Square, changing Cascade to 129 BPM and downloading the result produced 164,093 stereo frames of 16-bit PCM at 44.1 kHz. In the software-renderer pass the analyser output reached 161, and leaving the instrument closed its audio context. Axe reported zero violations in studio scans at 1366, 390 and 320 px.
- Headless Chromium failed to capture a full-height image and one image during playback, so normal viewport screenshots were used for visual checks. Physical-device audio and other browsers remain untested.

## Listening room verification

- Opening the room created zero audio contexts. Play created one, and the oscilloscope measured a nonzero peak of 0.0956 from the active signal. Selecting Cascade and increasing tempo to 129 BPM persisted in the studio after Escape. Playback continued through the transition.
- The dialog had no horizontal or vertical overflow at 320 × 650, 390 × 844, 768 × 900, 844 × 390 or 1366 × 768. The studio had no horizontal overflow at 320, 390, 768 or 1366 pixels. Axe reported zero violations for the dialog at 390 and 1366 and for the studio at 320, 390 and 1366.
- The first test found that unmounting the dialog before closing it lost keyboard focus. Closing during layout cleanup fixed it. In three follow-up runs with WebGL disabled, the close control received focus on opening and the launch control regained it after Escape or the close button. Body scrolling was restored each time.
- With SwiftShader the hero draw count settled at 24, rose to 26 on pointer motion, and reached 30 during playback. The frequency analyser measured a peak of 139. The keyboard shortcut K activated and released C5. Arrow navigation, note edit, clear, reset, preset selection and export worked. The Cascade WAV contained 164,093 stereo frames at 44.1 kHz and 16 bits per channel. Leaving the site closed the audio context.
- These checks use browser emulation and sampled output. Physical device playback and sound quality were not tested.

## Second edition

On 15 December 2026 the second edition was tested locally in Playwright Chromium 158 on /phase with SwiftShader WebGL2 and a separate software fallback run.

- Checked the hero, full-page composition and export panel at widths from 320 through 1440 px. No page overflow was seen on phone, tablet or desktop. The hero switches to stacked art on narrow screens and the sequencer uses two rows of eight steps. The audio panel and vinyl graphic fit at 320 px.
- The live 18,432-vertex mesh entered, settled and stopped drawing. Two samples 550 ms apart both showed 39 draws. Pointer movement took the count to 52. No AudioContext had been created at rest.
- The first playback check registered 52 spectrum reads, a peak of 171 on a byte scale and 82 cumulative draws. The reflective ring and bars both changed during playback. Next preset selected Cascade, Stop ended playback, and a MutationObserver recorded the K / C5 key activation and release. The step grid reacted to ArrowDown and Enter. Clearing notes disabled download. Reset, square wave and 129 BPM produced a stereo 44.1 kHz 16-bit file with 164,093 frames and a nonzero sample signal.
- The mobile menu focused Sounds. Escape closed it. Leaving through All sites closed the audio context. Axe-core found no violations at widths of 1366, 390 and 320 px. No focus targets were inside illustration containers. These checks do not establish conformance across browsers or hardware.
- With WebGL2 deliberately unavailable, a 1152 px software canvas rendered on desktop and the live spectrum still responded to playback on a phone viewport. Three-dimensional deformation and pointer reaction require WebGL2.
- TypeScript passed locally. No physical listening test was performed.

## Initial edition observations

### Layout and navigation

The browser reported document widths equal to viewport widths at 1440 × 900, 768 × 1000, 390 × 844 and 320 × 660. The desktop and tablet hero kept the instrument and chrome ring side by side. On phones the artwork moved below the actions and the step editor split into two groups of eight columns. Resizing re-rendered the worker canvas. At 1440 the ring was drawn at 1216 × 1216 pixels. No hydration messages or browser errors were observed.

The mobile menu moved focus to Sounds. Escape closed the menu and returned focus to its trigger. Studio navigated to the keyboard below the sticky header. The first guide disclosure opened. No interactive descendants were found in marked illustrations. With JavaScript disabled the headline, portfolio route and LinkedIn link remained available. Playing and exporting require JavaScript and Web Audio.

### Motion evidence

At 1440 × 900, computed transforms and SVG offsets were sampled on arrival, at intermediate scroll positions and after settlement.

| Section | Observed motion |
| --- | --- |
| Intro | The ring matrix progressed from scale/rotation components 0.975 and −0.049 to identity. The title reached full opacity. |
| Sounds | Vertical scale advanced from 0.18 through 0.463 to 1 and reversed to 0.270. |
| Keyboard | First key moved from 9 px to 5.48 px to zero. |
| Sequencer | First column scale progressed from 0.86 through 0.942 and 0.976 to 1. |
| Tone | SVG dash offset moved from 1 through 0.66 and 0.16 to zero. Reverse scroll returned it to 0.5. |
| Timing | Timing ticks expanded from scale 0.10 through 0.457 to 1. |
| Export | Divider grew from 0 through 0.366 to full width. |
| Guide | Rules progressed from scale 0 through 0.281 and 0.487 to 1. |

After a client navigation to the portfolio and back there was one sculpture canvas, zero active audio contexts, and the spectrum still scrubbed from 0.18 to 0.583. The trigger registry was not exposed globally.

### Audio and controls

There was no active AudioContext on load. Playing advanced the current step from 02 to 04, the next preset changed to Cascade, and stopping removed the current step. A focused K press lit C5. ArrowUp and Enter activated step 1 at C5. Clearing disabled the download button, and reset restored it. Selecting a square wave and advancing the tempo to 129 generated a valid WAV with 164093 frames, 44.1 kHz, 16-bit stereo. Navigating away while playing closed the audio context.

Separate Web Audio checks measured nonzero stereo signal for each preset and silence for all rests. Exports lasted 5.00, 3.75 and 6.32 seconds respectively. Signal levels and channels were measured in headless Chromium. No listening test or physical mobile-device test was performed.

A short development-mode playback check at 390 × 844 with 3× CPU throttling recorded a largest main-thread task of 223 ms and a rounded JS heap reading of 68 MB before and after the short test. These are development observations, not production benchmarks. The sculpture worker exits after its frame. There is no idle animation loop.
