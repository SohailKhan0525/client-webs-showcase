# Verification, 15 December 2026

The Next.js production build and TypeScript check ran locally with Node 24. Python Playwright drove headless Chromium 158 against the local production server. The browser tests used emulated viewport sizes, not physical devices. See the individual checks in [Daybreak](app/daybreak/checks.md), [Méridien](app/meridian/checks.md) and [Phase](app/phase/checks.md). Temporary screenshots and diagnostic scripts are outside the repository.

## Portfolio checks

- Opened / at 1440 × 950, scrolled through all eight chapters, went back up, then resized to 1280, 1024, 768, 761, 600, 430, 390, 360 and 320 CSS pixels. No horizontal page overflow or broken fragment targets were found. Inspected the full desktop and narrow layouts, including the price baseline, illustration clearance and collapsed navigation.
- The first Tab reached the skip link. The mobile menu opened, closed with Escape and linked to Pricing. Enter expanded a question. The premium arrow selected Méridien in the brief. The clipboard contained the corresponding draft and the entered business name. The unavailable-clipboard test selected the draft and showed manual instructions. These checks never sent a message.
- Opened each concept from the gallery and used All sites to return. Each route had one h1, its own title and image metadata, and zero interactive descendants of artwork. With JavaScript disabled each page still exposed its headline and LinkedIn link. Interactive parts such as the synth and copy helper need JavaScript. Production browser checks logged no page errors or hydration warnings.
- An instrumented temporary dev build tracked the actual ScrollTrigger registry across all three round trips. The homepage had the same six distinct triggers every time, and the reduced-motion setting left zero. Reduced-motion checks also ran with a 390 × 844 production viewport on all four routes. The static homepage had no inline transforms on the timeline or posters.
- Verified share art generation for all four 1200 × 630 PNGs. A social platform can cache previews and require authentication. No LinkedIn post or live message was attempted.

## Timed observations

Computed CSS was sampled at multiple instants during the local production run, with a separate slower scroll in the instrumented dev copy for the entries that had already completed during production sampling.

| Chapter | Sampled change |
| --- | --- |
| Intro | Underline stroke offset 1 → 0. |
| Work | Poster translation 8.28 px → 0, scale 0.989 → 1. |
| Services | Symbols started at 65% size and −32°, passed through a smaller tilt, and returned to the identity matrix. |
| Process | The line reached 24%, then 100%, and shortened to 34% on reverse scroll. |
| Pricing | The first rule passed through 12 sampled scales from 0 to 1. |
| Brief | The divider grew from 4% to 37% to 100% and returned to zero on reverse. |
| FAQ | The plus rotated from −90° to 0 through ten sampled poses. |
| Contact | The final stroke offset went from 1 to 0. |

The assets are vector geometry and a bounded CPU render. The share image renderer and font parser are build-only dependencies. The UI does not load a third-party font service, tracking pixel or remote media. Production browser checks cover Chromium. Safari, Firefox and physical audio output were not tested.

## Accessibility scan

Axe-core initially flagged accessible names that differed from the visible labels on the three gallery links and the eight instrument keys. Both now use their rendered text for their name. A repeat scan of the production build at 1366 × 768 and 390 × 768 reported zero violations on all four initial pages. Automated checks do not certify full accessibility.
