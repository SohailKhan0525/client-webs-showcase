# Méridien verification

15 December 2026 • Playwright with headless Chromium against a local Next.js development build. The viewports are browser simulations. Physical devices and other browsers have not been tested.

## Rendering and interactions

- Visually checked the hero, full route and finishing spread at 1440 × 900 and 390 × 844. Also reviewed 768 px and 320 px layouts. Retuned the width of the introduction so the minute track clears the text. In the final resize sequence, the page matched viewport widths of 320, 390, 760, 768, 900, 1104, 1366 and 1728 px. No measured text or button overflow.
- Selecting Midnight blue set the query to ?dial=ocean. The SVG dial fill passed through RGB (12, 59, 67) to (17, 47, 88). The loupe stepped through the crown, bracelet and sunburst. Selecting Bordeaux updated the final spread. Copy placed the local URL ending in ?dial=wine on the clipboard. Reloading on a phone viewport restored Solstice Bordeaux.
- Keyboard Home and End on the wrist ruler reached 44 and 80 mm. In the phone menu, Tab reached Design and Escape closed the menu.
- The hero watch contained 330 SVG descendants. There were zero interactive descendants of artwork. Axe-core reported no violations on the main views at 1440, 390, 768 and 320 px and a final 1728 px run with the Bordeaux finish. No browser errors were observed. Automated checks cover only part of the accessibility surface.
- Temporary inspection captures in the test workspace include /tmp/m2-1440.png, /tmp/m2-390.png, /tmp/m2-tall.png and /tmp/m2-check768.png. They are excluded from the source tree.

## Motion samples

During a desktop run, the script sampled computed matrices through a complete vertical scroll, then jumped back to the top. The dial scale, draft and gear samples all returned to their opening states after the jump.

| Chapter | Observed effect |
| --- | --- |
| Solstice | The leading watch transform coefficient settled from 1.075 through 1.003 to 1. The outer engraving and second hand both completed their rotation. The crystal highlight travelled from −480 through −290 to 530 SVG units. |
| Proportion | The dimension paths progressed from an offset of 1 to 0. |
| Under the loupe | The lens reached 14 sampled scales from 1.11 to 1. |
| Movement | The larger wheel advanced 60° and the smaller reversed 90° across 12 sampled poses. |
| Finishes | Separator width grew from 5% to 100% across eight sampled states. |
| Fit guide | Measuring ticks moved from −12 px to zero. |
| Specifications | Rows moved from 12 px to zero. |
| Selection | The final framing line reached ten sampled widths from 5% to 100%. |

## Collector's edition verification

- Tested the updated route and its comparison dialog in Chromium at 1440 × 900, 768 × 910, 390 × 844 and 320 × 690. Document widths matched each viewport. Axe-core reported zero violations on these runs. After a dialog style adjustment, repeated the desktop and both phone dialog scans with the same result.
- ArrowRight moved the split from 50% to 51%. Home and End reached the two limits. A mouse drag reached 64% and simulated touch drags reached 84% on both phone widths. Escape returned focus to the opening Compare dials button.
- Choosing Bordeaux in the dialog set the query to `?dial=wine`. The second loupe control showed The crown. Reopening the comparison from Finishes kept Bordeaux on the left.
- Reviewed the new desktop cover, aligned split dials, small-screen control spacing, brushed gold details and final signature. Local inspection images include /tmp/m3-final.png, /tmp/m3-dialog-final.png, /tmp/m3-dialog390-final.png and /tmp/m3-foot.png. No inspection images are bundled with the application.
- Choosing the opposite finish swapped the pair without duplication. Copying the confirmed choice produced the local URL ending in `?dial=wine`. Reloading restored Solstice Bordeaux. At 1330 × 820 the Finishes navigation item acquired the location marker and its target aligned 90 px from the top below the header. The refined hero watch had 332 SVG descendants. See /tmp/m3-mobile.png and /tmp/m3-bordeaux.png.

## Daylight and moonlight verification, 15 December 2026

- Ran the route in Chromium at 1440 × 900, 768 × 910, 390 × 844 and 320 × 690. Each document fit its viewport. Axe-core reported zero violations on the page and comparison dialog at all four widths and in separate scans of the night portrait and open mobile menu.
- A narrow-screen layout check caught a grid collision. After assigning the portrait and controls explicit positions, checked the corrected layout on both phones and the tablet.
- ArrowRight changed Daylight to Night and the luminous layer reached full opacity. Tapping Daylight returned to the daytime view. Escape dismissed the mobile menu, and opening it again and tapping Fit guide navigated to `?dial=wine#fit`.
- Home set the comparison to 0%. Choosing Bordeaux set `?dial=wine`. The loupe tabs cycled from sunburst to crown to bracelet and back, with Home and End reaching the first and last tabs. ArrowRight moved the finish selection from Ocean to Bordeaux. Copying produced the colour-specific URL and reloading restored Solstice Bordeaux.
- Entering 44, 80 and 63 mm produced 86%, 48% and 60% coverage. An out-of-range 99 mm reverted to 63 mm. ArrowLeft on the slider then updated the field to 62 mm.
- Temporary review captures included /tmp/m4-sm.png, /tmp/m4-night-sm.png, /tmp/m4-night390.png, /tmp/m4-menu.png and /tmp/m4-fit390.png. Touch checks used emulation. Physical devices and Safari remain unverified.

## Solstice in motion verification, 15 December 2026

- In Chromium on desktop, sampled the finish, watch transform and glint during the first visit and again after scrolling past the hero and returning. Both runs showed Forêt, Minuit, Bordeaux, then Forêt. The watch settled at the identity transform and the glint at zero opacity. On a 320 × 690 touch viewport, the sampled colours changed at approximately 1.01, 2.25 and 3.67 seconds and held through six seconds. The GSAP sequence lasts 4.8 seconds.
- Selected Bordeaux while the opening was playing. The dial stayed on Bordeaux after leaving and returning to the hero and after reloading the shared URL. In the 320 px view, switching to Night illuminated the hands and hour markers. Choosing Bordeaux from the comparison preserved `?dial=wine`.
- Moved the draft reveal to 100%, 0%, 1% and 99% by keyboard and to 48% by touch. The 2× lens followed arrow keys to 56% horizontally and 44% vertically. A touch gesture repositioned it, and Escape closed it. Eight samples of the manual gear turn showed the driver returning to its original angle and the smaller wheel ending a half-turn from its start, in addition to the linked scroll rotation.
- Checked the Minuit finish and adjacent reference, Umber and Light wrist previews, 68% case coverage at 56 mm, and inch conversions including 0.35 in case height and 1.65 in lug span. The copy button put the URL ending in `?dial=ocean` on the clipboard.
- Downloaded and visually inspected two different 1200 × 1600 PNG portraits. The desktop selection produced Minuit, S38.02. The touch selection produced Bordeaux, S38.03. Each showed the matching dial, background and reference. The footer offered website projects from ₹499 with separate portfolio and LinkedIn links.
- At widths 320, 390, 768 and 1440, the document matched the viewport and axe-core flagged zero violations on the main page and the comparison dialog. A separate narrow phone scan after using the additional controls also returned zero violations. Physical devices and Safari remain unverified. Temporary review files were kept outside the repository in /tmp/watch5test.
