# Studio edition verification, 15 December 2026

The Next.js production build, social artwork and TypeScript check ran on Node 24. Python Playwright drove headless Chromium against the local production server. The concept test notes cover [Daybreak](app/daybreak/checks.md), [Méridien](app/meridian/checks.md) and [Phase](app/phase/checks.md).

## Portfolio and pricing

- Tested responsive layouts between 320 and 1440 px. The price link and Explore work button originally wrapped at 320 px. Shorter padding and smaller gaps kept both labels on one line. All sampled widths had zero document overflow.
- Changed from Sapphire to Jade to Rose gold and back. Checked the changing sculpture, heading, buttons and background. Verified the project posters tilt in response to the pointer and the grid and list buttons change the layout. Mobile navigation opened, closed with Escape and reached Pricing.
- Followed the opening ₹999 link and tested each package. Each action selected the matching package and wrote its correct starting price of ₹999, ₹3,999 or ₹9,999 into the LinkedIn draft. Verified copied text included the business name. Custom text survived field edits. Use suggestion restored the current package and business. With clipboard access unavailable the fallback selected the full draft for manual copying.
- The skip link took the first Tab. Enter opened FAQ disclosures. Followed each project and returned with client-side navigation. Each page had one main heading, a distinct title, a share card, no broken local anchors and zero controls inside the illustrations. With JavaScript off all four headings and LinkedIn links remained available.
- Reviewed the four 1200 × 630 preview cards and the 1200 × 1500 portrait graphic. The home card and the portrait read the price from the same package record as the website. No inquiry or LinkedIn post was sent.

## Motion and layout observations

In a temporary instrumented development copy, the ScrollTrigger registry returned to eight distinct home triggers after each demo round trip. Switching the OS animation setting did not change the list. Tested the software renderer at 1366, 768, 390 and 320 px with WebGL off. The GPU renderer responded to pointer movement, then stopped issuing draws at rest. The headless WebGL driver logged readback stalls during captures.

| Section | Browser observation |
| --- | --- |
| Intro | The sculpture turned into place, held the same draw count for a 550 ms idle sample and turned with the pointer. |
| Work | The posters began at 98% scale and 28 px below their resting position on mobile. Pointer motion changed the perspective transform. |
| Services | Symbols moved from 55% scale and a −23° rotation to full size and upright. |
| Process | The timeline passed 5%, reached 100% and shrank to 15% on reverse scroll. |
| Pricing | The first rule went through 12 sampled scales from 0 to 1. Prices move into alignment at full contrast. |
| Brief | The divider grew from 0 to 37% to 100% and returned to zero. |
| FAQ | The first plus turned a quarter turn through nine sampled positions. |
| Contact | The signature stroke offset went from 1 to 0. |

The slow-scroll development run captured the rule, plus and signature effects separately. On production those effects had already started by the time the script reached their chapters.

## Accessibility and limits

The first scan flagged low-contrast prices during entrance. Removed the price fade, rebuilt and scanned again. Axe-core reported zero violations across all four initial production pages at 1366 × 768 and 390 × 768 and across all three homepage finishes at 1366 × 840. The static motion inventory checker expects an alternate motion mode that was intentionally omitted for this project. It reported only those missing entries. Automated checks do not establish full accessibility. Physical devices, Safari, Firefox, physical audio output and LinkedIn's preview cache were not verified.
