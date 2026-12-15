# Daybreak verification

15 December 2026 • Local Next.js development build on /daybreak. Playwright Python with headless Chromium. These are emulated viewports.

## Layout and actions

- Loaded 1440 × 900, 768 × 1024, 390 × 844 and 320 × 670. Page width matched each viewport. Checked headline breaks, illustration clearance and menu readability. The phone layout stacks the illustration below the actions. Temporary desktop and phone captures were inspected at /tmp/daybreak/1440.png and /tmp/daybreak/390.png. The full page was inspected at /tmp/daybreak/1440-full.png.
- At 1366 × 768, scrolled in 110 to 300 pixel steps down the page, then returned to the beginning. Resized to 375 × 812. No horizontal overflow or interactive descendants of illustrations. No hydration or runtime errors observed.
- The first Tab focused the Daybreak home link. The primary link moved to the menu. Hot, Iced and All displayed 4, 4 and 8 drinks. The two temperature choices and four flavor choices resulted in eight different matching drinks. Increasing to four servings produced 60 g coffee and 960 g total water, with the plus button disabled. The minus button disabled at one serving. Enter opened the first FAQ and Space closed it. Back to top returned to the hero.
- Without JavaScript the HTML contained the main heading, full eight-drink menu, four native disclosures and the designer's LinkedIn link. Filtering, drink matching and recipe scaling require JavaScript.

## Motion

A requestAnimationFrame sampler recorded distinct changes to computed transform matrices during the normal-motion run. Counts include initial and final states. All targets reached their final pose.

| Section | Sampled element | Changes in sequence |
| --- | --- | --- |
| Morning | data-stride | 53 states, angled cup to walking stance |
| Menu | data-menu-line | 40 states, 0.1 to full horizontal scale |
| Match | data-sun | 50 states, rotated to upright stamp |
| Special | data-soda | 5 states, 24 px raised to aligned drink layers |
| Bakery | data-bake | 38 states, 8 degree tilt to level |
| Roast | data-bean | 7 states, 80 degree rotation to resolved position and back to 80 degrees on reverse scroll |
| Brew | data-step | 30 states, 0.35 to full scale |
| Questions | data-faq-rule | 34 states, 0.1 to full horizontal scale |

The reduced-motion run showed one untransformed state for each target, with the Iced filter still working. In a separate temporary instrumented build, ScrollTrigger.getAll() showed seven unique coffee triggers at the top after resizing between phone, desktop and tablet. Two client navigations to the portfolio and back each showed zero coffee triggers away and seven on return. Switching to reduced motion removed all remaining coffee triggers.

At 390 × 844 with fourfold CPU throttling, the first second of hero motion produced 54 frame samples and an approximate JS heap of 60.3 MB at both ends. The measured layout shift was 0.007. The development build recorded nine startup tasks over 50 ms, including one 103 ms task starting during the animation. These measurements include development tooling and are not production performance guarantees.
