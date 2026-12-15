# Second edition verification, 15 December 2026

The Next.js production build, share card generation and TypeScript check ran on Node 24. Python Playwright drove headless Chromium 158 against the local production server. See [Daybreak](app/daybreak/checks.md), [Méridien](app/meridian/checks.md) and [Phase](app/phase/checks.md) for the concept tests.

## Portfolio

- Inspected the 1440 × 950 desktop view, 768 px tablet layout and 390 and 320 px phone captures. The production page had no horizontal overflow at those widths or at 1280, 1024, 761, 600, 430 and 360 px. Tested both gallery layouts and their buttons. Mobile navigation opened, closed with Escape and reached Pricing.
- The keyboard skip link received the first Tab. Enter expanded an FAQ. The premium action selected Méridien, and the copied text included the entered business name. A manual message survived a business-name change. Use suggestion generated a new message with the updated business. A separate dev check disabled the clipboard API and verified the text selection fallback.
- Opened the three demos by client navigation and returned from each. Each route had one main heading, a distinct title and share image URL. No broken same-page links or controls inside the illustrations were found. With JavaScript off all four pages still displayed their heading and LinkedIn contact link.
- A temporary instrumented copy of the development build exposed the ScrollTrigger registry. All three round trips returned to the same eight distinct homepage triggers. Animation ran with either OS animation preference. With WebGL disabled the alternative renderer drew the knot at 1366, 768, 390 and 320 px.
- Inspected all four generated 1200 × 630 social cards. No message or LinkedIn post was sent. The platform can cache cards.

## Motion observations

| Chapter | Browser observation |
| --- | --- |
| Intro | The mesh drew 10 frames, held the same count over a 550 ms idle sample and reached 21 after pointer movement. The light and silhouette changed with the turn. |
| Work | Phone posters started 28 px low and at a slight angle. The settled gallery had an identity transform. Switching views rearranged all three projects. |
| Services | The symbols started at 55% scale and −23° rotation and reached their full upright pose. |
| Process | The line passed 5%, reached 100%, then returned to 15% during reverse scroll. |
| Pricing | The first rule passed through 12 sampled scales from 0 to 1. |
| Brief | The divider grew from 0 to 37% to 100% and returned to zero. |
| FAQ | The plus rotated a quarter turn through ten sampled poses. |
| Contact | The ink stroke offset went from 1 to 0. |

The last three entry effects were sampled during a separate slower dev scroll where the production run had already passed the animation trigger. No runtime exceptions or hydration errors were observed. The headless GPU reported readback stalls while capturing frames. Frame rate depends on the device.

## Accessibility and limits

Axe-core reported zero violations on all four initial production pages at 1366 × 768 and 390 × 768. A separate dev scan of the list layout also found zero violations at the four software-renderer widths. Automated scans do not establish full accessibility. These are emulated browser viewports. Physical devices, Safari, Firefox, physical sound output and LinkedIn's preview cache were not verified.
