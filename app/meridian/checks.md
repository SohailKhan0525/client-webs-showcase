# Méridien verification

On 15 December 2026, Playwright drove headless Chromium against a local copy of the Next app at /meridian. These observations are for the browser simulation. Temporary screenshots and instrumentation were discarded after review.

- **Layouts.** Inspected desktop, tablet and phone screens, the full page, and enlarged detail views. Extended the bracelet through the hero crop, corrected SVG color inheritance in the magnified views, and centered the crown in its detail frame. After resizing across 320, 390, 768, 900, 1104, 1440 and 1728 CSS pixels, the document had zero horizontal overflow and no measured text or control overflow.
- **Interactions.** All ten initial keyboard stops at 1440 × 900 had solid focus outlines. Opening the 390 × 844 menu, pressing Tab and pressing Escape reached Design and closed the menu. The Finishes link landed within one pixel of the section. No interactive descendants appeared in illustration elements. All three gallery frames rendered. Selecting midnight blue then oxblood updated the dial, wording and URL. Keyboard Home and End changed the wrist width to 44 and 80 mm, with a case span of 86% and 48% respectively.
- **Share link.** The clipboard contained the local page URL followed by ?dial=wine. Opening it from scratch and reloading it restored Solstice Bordeaux after hydration. Without clipboard permission, the site displayed a selectable fallback field.
- **Accessibility.** With reduced motion, the watch and zoom had no transform and every row and rule was complete. With JavaScript disabled, the title, main anchor and LinkedIn link remained visible. Dial changes, menu expansion, wrist simulation and copy require JavaScript.
- **Render cost.** The hero watch had 313 SVG nodes including its reused shapes. At 390 × 844 with Chromium's fourfold CPU slowdown, 127 animation frame callbacks arrived over about 2.2 seconds while the mobile hero settled. The longest gap was 115 ms. This simulation does not measure physical devices.

## Motion evidence

Computed styles were sampled over time at 1440 × 900 while traversing the entire page and reversing direction. No errors or hydration mismatches appeared.

| Section | Observed sequence |
| --- | --- |
| #solstice | Hero watch scale sampled at 1.0514, 1.0229 and 1.0000. |
| #design | Measurement strokes changed from offset 1 to 0 and back to 1 after rapid reverse scrolling. |
| #dial | Close-up zoom decreased from 1.11 through 1.056 to 1 and returned to 1.11 on reverse. |
| #movement | The large wheel's rotation matrix reached cosine 0.5 and sine 0.866, then returned to identity. |
| #finishes | Rule width passed 50% and 86% before reaching full width. |
| #fit | Measuring ticks shifted from −12 px through −5.84 px to rest. |
| #specifications | Data rows returned from 12 px through 2.74 px to zero. |
| #selection | The gold rule opened from 5% through 49%, 75%, 92% and 99% to the full width. |

After a desktop-to-mobile resize there were still seven route-owned ScrollTriggers. Reduced motion brought the count to zero. Restoring motion returned it to seven. Following All sites and reopening Méridien in the client router changed the count from seven to zero and back to seven.
