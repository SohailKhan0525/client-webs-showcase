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

## Illustrated takeaway ticket

Rechecked on the local development server with Playwright in headless Chromium. The desktop mascot responded to pointer movement with a three-dimensional transform. The temperature filters returned four hot drinks, four iced drinks and all eight drinks. Clicking Double espresso moved to the builder with a sample price of ₹89. Adding a cookie increased the sample total to ₹148. Copy link produced `/daybreak?cup=espresso&side=cookie#match`, which restored both choices on a fresh page. Print emulation isolated the ticket with both prices and the correct total. The bakery’s croissant pairing produced ₹198. Switching to the spritz kept the croissant for ₹248. With clipboard access unavailable the page showed a selectable link.

The browser reported zero horizontal overflow at 768, 390 and 320 pixels, including the longest drink name. Axe reported zero violations at 1440 and 390 pixels. The two-serving calculator showed 480 g of water. Enter opened a disclosure, and opening the last one closed the first. Physical device and printer tests are outside this browser run.

A loop over two temperatures, four flavors and four bakery choices yielded 32 unique combinations. Each accessible total matched the sum of the displayed prices, including drink-only tickets. Review screenshots were saved outside the repository under /tmp/cafe3.

## Sunrise print edition

Playwright drove the local Next.js development build in headless Chromium. The new header exposed all seven links on phones. Tab followed by Escape closed the disclosure and returned focus to its trigger. Choosing Find my drink jumped to the ticket builder. The Brewing and Tickets topics switched by button, Enter opened a question and switching topics closed the old answer.

The bloom timer counted from 0:30 to 0:29, paused at 0:29, resumed and reset to 0:30. Advancing the test clock by 31 seconds during a fresh run produced 0:00 and Step 3 of 3. Finish brew and Brew again completed and reset the sequence. The two-serving recipe showed 480 g of water. Repeated the temperature filters, espresso and cookie ticket, print isolation, clipboard and fallback, URL restore and pastry and spritz totals from the preceding check.

The first accessibility scan found that the bakery labels omitted the visible surcharge. The labels now include each price. Subsequent axe scans at 1440, 768, 390 and 320 pixels found zero violations, including the open header at 320 pixels. A screenshot exposed a clipped return arrow on the narrowest footer. Resizing the wordmark and repeating the geometry test found no clipped heading, summary, paragraph, link or button at 320, 360, 390, 768, 1024 or 1366 pixels. Inspected captures under /tmp/cafe4, including banner1366.png, match1366.png, brew1366.png, nav-final.png and tiny-footer320.png. Physical hardware and print output are unverified.
