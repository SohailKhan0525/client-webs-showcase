# Mini site and animated showcase edition, 15 December 2026

The Next.js production build, prebuild social artwork and TypeScript checks ran on Node 24. Playwright drove headless Chromium against the production build on loopback. The individual demo test notes include the [Daybreak opening and menu](app/daybreak/checks.md), [Méridien timepiece and print](app/meridian/checks.md) and [Phase instrument and audio files](app/phase/checks.md).

## Packages, downloads and links

- Starting at the hero link, tested all four package actions with touch input. Mini at ₹499, Simple at ₹999, Premium at ₹3,999 and Immersive at ₹9,999 each selected the appropriate option and price in the draft. With Help me choose and ₹350 the visitor could copy a matching request with no package commitment. Entering 1,200 after manual edits preserved the visitor's text. Use suggestion inserted ₹1,200 and the current details. No message was sent.
- At 320, 390, 768 and 1440 px inspected the mountain banner, maker preview, copy form, process and footer. The modal fit horizontally at every tested width. Escape returned focus to Make a free card. Tested 1600 × 900 PNG downloads for short and long names, a description and contact line. Carrying the details into the brief omitted the contact line. The business description could be removed. Generated graphics and form values stayed local.
- Checked the designer’s personal portfolio URL against the active Vercel domain and matching LinkedIn profile. Verified the designer's links on all four routes. Reviewed the new ₹499 home preview and portrait graphic. LinkedIn's cache and posting flow are outside the test.
- The carousel responded to a horizontal swipe, arrow keys and Next. Filters showed three pricing, four process and two launch answers. All restored all nine. Verified keyboard disclosure, navigation to and from all three demos, the mobile menu and in-page links. No page errors were logged. Without JavaScript the four headings and LinkedIn anchors stayed available.

## Motion and visual quality

Checked the home ribbon changing to jade, rose gold and sapphire with WebGL. Draws stayed at 17 over the idle sample and increased to 22 with pointer input. The software fallback was also exercised. The headless GL driver logged readback stalls during screenshots. The process rail advanced from zero through 3% to full length and returned to 12% in reverse. The message rule passed 37% and the signoff line reached a zero stroke offset. Inspected the paper plane, sunrise, miniature boat, postmark and robot greeting. Some one-time animations had completed by the time the test scrolled to them.

Axe-core reported zero violations on all four initial production routes at 1366 and 390 px, and on both the home page and its dialog at 1440, 768, 390 and 320 px. No document overflow, broken local anchors or controls inside the artwork were found in these passes. The static inventory covers 32 sections and 36 illustrations. Its only remaining warnings are the absent alternate motion entries, intentionally omitted per project direction. Automated scans cannot establish full accessibility. Physical devices, printers, speakers, Safari and Firefox were not verified.

## Previous verification

### Catalogue edition, before Mini was introduced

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
