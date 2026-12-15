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
