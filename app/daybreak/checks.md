# Daybreak browser verification

15 December 2026, local Next.js development build at /daybreak, driven by Python Playwright with headless Chromium.

## Layout and actions

Inspected the 1440 × 900, 768 × 1024, 390 × 844 and 320 × 670 screens and full desktop and phone pages. The browser reported matching viewport and document widths. On phones the mascot follows the links, the menu uses one column, and the match ticket sits below its controls. Temporary screenshots were held outside the repository at /tmp/cafe2 during review.

A 1366 × 768 full scroll in 110 to 300 pixel steps was followed by a jump to the beginning and a resize to 375 × 812. Both sizes showed zero horizontal overflow, no interactive descendants inside illustrations and no axe-core violations. No console errors or hydration warnings were reported. These were desktop browser simulations.

Tab reached the wordmark, the primary action landed at the menu, and the Hot, Iced and All buttons showed 4, 4 and 8 drinks. Choosing two temperatures across four profiles produced eight different ticket results. The serving calculator reached 960 g of total water at four servings and disabled the increment button, then disabled decrement at one. Enter opened a FAQ and Space closed it. The top link returned to the hero. With JavaScript disabled, the main heading, all eight drinks, four native disclosures and the designer's LinkedIn link were present.

## Motion observations

A requestAnimationFrame sampler captured changes in computed transforms. All hero layers reached their final pose. The checkerboard translated horizontally by 160 pixels at full scroll, while reversing scroll returned the coffee beans to their initial angle.

| Section | Sampled element | Distinct states observed over time |
| --- | --- | --- |
| Morning | Cup, sunrise, blink and checkered ribbon | 53, 92, 13 and 9 respectively |
| Menu | Rule | 40 from 10% to full width |
| Match | Ticket and sun | 44 and 50 from tilted to final print |
| Special | Glass layers | 5 from 24 px above to aligned |
| Bakery | Pastry | 36 from tilted to upright |
| Roast | Coffee beans and landscape | 7 each from displaced to settled |
| Brew | Step marker | 30 from 35% to full size |
| Questions | Rule | 34 from 10% to full width |

The same first-load motion ran when the browser's system animation preference changed. The development run sampled 60 frames during the first second of hero animation and reported a cumulative layout shift of 0.010. These measurements include development tooling.
