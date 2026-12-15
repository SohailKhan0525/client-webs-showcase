# Catalogue edition verification, 15 December 2026

The Next.js production build, social artwork and TypeScript check ran on Node 24. Python Playwright drove headless Chromium against the local production server. The concept test notes cover [Daybreak](app/daybreak/checks.md), [Méridien](app/meridian/checks.md) and [Phase](app/phase/checks.md).

## Portfolio and pricing

- Inspected mobile, tablet and desktop layouts at 320, 390, 768 and 1440 px. The production page also fit 360, 430, 600, 761, 1024 and 1280 px without horizontal document overflow.
- Captured the automatic shift from sapphire to jade to rose gold and back on the GPU and software renderer. Verified the hero has no manual colour selection. Leaving the section and scrolling back replayed the sequence at each tested width. Checked the three gallery layouts. A simulated left swipe advanced from Daybreak to Méridien and the Next action brought Phase forward. ArrowRight advanced the gallery from its view selector. Mobile navigation opened, closed with Escape and reached Pricing.
- Followed the opening ₹999 link and tested each package. Each action selected the matching package and wrote its correct starting price of ₹999, ₹3,999 or ₹9,999 into the LinkedIn draft. Verified copied text included the business name. Custom text survived field edits. Use suggestion restored the current package and business. With clipboard access unavailable the fallback selected the full draft for manual copying.
- The new draft respected its 1,200-character limit. The skip link took the first Tab. The FAQ filters showed two price answers, four process answers and two launch answers. All restored eight. Enter opened a disclosure. Followed each project and returned with client-side navigation. Each page had one main heading, a distinct title, a share card, no broken local anchors and zero controls inside the illustrations. With JavaScript off all four headings and LinkedIn links remained available.
- Reviewed the four 1200 × 630 preview cards and the 1200 × 1500 portrait graphic. The home card and the portrait read the price from the same package record as the website. No inquiry or LinkedIn post was sent.

Temporary captures during verification included /tmp/hero-pass0.png, /tmp/hero-pass1.png, /tmp/hero-pass2.png, /tmp/carousel390.png and /tmp/change-full1440.png.

## Motion and layout observations

In a temporary instrumented development copy, the ScrollTrigger registry returned to eight distinct home triggers after each demo round trip. Switching the OS animation setting did not change the list. Tested the software renderer at 1440, 768, 390 and 320 px with WebGL off. The GPU renderer stopped issuing draws at rest and responded to pointer movement. The first local production run recorded 13 draw calls on settling, 13 after 550 ms at rest and 19 following pointer motion. The headless WebGL driver logged readback stalls during captures.

| Section | Browser observation |
| --- | --- |
| Intro | The sculpture turned into place, held the same draw count for a 550 ms idle sample and turned with the pointer. |
| Work | The posters began at 98% scale and 28 px below their resting position on mobile. Pointer motion changed the perspective transform. |
| Services | Symbols moved from 55% scale and a −23° rotation to full size and upright. |
| Process | The timeline passed 5%, reached 100% and shrank to 15% on reverse scroll. |
| Pricing | The first rule went through 12 sampled scales from 0 to 1. Prices move into alignment at full contrast. |
| Brief | The divider grew from 0 to 37% to 100% and returned to zero. |
| FAQ | The first plus turned a quarter turn through ten sampled positions. |
| Contact | The signature stroke offset went from 1 to 0. |

The slow-scroll development run captured the rule, plus and signature effects separately. On production those effects had already started by the time the script reached their chapters.

## Accessibility and limits

Axe-core reported zero violations across all four initial production pages at 1366 × 768 and 390 × 768. In development scans of the portfolio it found zero violations in the standard view and the project carousel at 1440, 768, 390 and 320 px. The static motion inventory checker expects an alternate motion mode that was intentionally omitted for this project. It reported only those missing entries. Automated checks do not establish full accessibility. Physical devices, Safari, Firefox, physical audio output and LinkedIn's preview cache were not verified.
