# Zaheer • Interactive studio portfolio

A potential client arriving from LinkedIn should see a realistic entry price in the first screen, try the work and leave with a useful, personal message. All enquiries are by LinkedIn text. Keep the three projects clearly identified as original concept sites, separate from the package commitments.

## Visual direction

Place a sculpted, finely ribbed glass ribbon in a dark studio. Three interlocking loops, three automatically lit metal finishes and three projects. Fine curved light paths frame the art. The accent, light and type change with each material. A single 4.8 second sequence travels across the rotating mesh, sapphire to jade to rose gold and back to sapphire. It runs again when a visitor returns to the opening scene from below. The hero has no finish controls. Pair sharp Instrument Sans headings with one italic Instrument Serif gesture, small DM Sans details, thin rules and confident white space. Use a 1380px maximum grid, 6.3% desktop gutters, 5.5% on phones. Transition from the dark portfolio into illustrated design notes on white, a night flight through the process, an editorial pricing spread and a personal letter. Return to the same studio light at the close.

## References and choices

- [Land-book Framer selection](https://land-book.com/design/website/framer) and [MotionSites](https://motionsites.ai/3d-websites) informed the strong opening spread, single 3D focal point and direct access to work.
- [21st.dev sliding tabs](https://21st.dev/%40xevrion/components/xevrion-sliding-tabs) and the [designs.here site source](https://github.com/designs-here/designs.here) informed the sliding navigation, segmented gallery switch, brushed rim buttons and Wind-inspired line field.
- [Aceternity 3D Card](https://ui.aceternity.com/components/3d-card-effect) and [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) informed the perspective and local light reflection of each poster and pricing panel. Write original CSS, geometry and GSAP treatments.
- [Growitate](https://www.growitate.com/starter-plan) and [ResumeAnna](https://resumeanna.in/website.html) show affordable Indian one-page and package offers. Keep ₹999 for a four-section one-page build with supplied text, ₹3,999 for a small brand site and ₹9,999 for an interactive experience. Show one-time design and build fees, costs excluded and the preferred price in the draft. No invented sales, discounts or endorsements.

## Catalogue edition

Reviewed all 132 entries in the [live designs.here gallery](https://designs.here/designs/) and the 82 public designs in [the project source](https://github.com/designs-here/designs.here/tree/main/src/data). Apply the free patterns to real client tasks, with original geometry, product text, colours and interactions. Design use is covered by the [designs.here licence](https://designs.here/licence/). Retain the eight-part route structure and the price and LinkedIn contact flow.

- Header and opening. Adapt mobile-nav, status-dot, rim-button and dither-button. Light the 3D ribbon with the atmospheric depth of night-sky, the sweeping dots of dither-wave and the flowing lines of wind. Use one indexed draw and a transition on the software renderer. Stop drawing when the hero leaves the viewport.
- Portfolio. Use segmented-control for Grid, Ring and List. Adapt card-ring for a perspective display with three live previews. Keep swiping and arrow navigation, allow direct selection and use the gallery links for real navigation. No autoplay.
- Service diagrams and project milestones. Use feature-grid, drafting paper and a stepper that progresses with scroll. Keep the flight illustration.
- Estimates and brief. Pattern the pricing headers with dots, rings and grids. Adapt option-cards around real radio inputs, text-field, textarea and contact-form with a counter, local edits, manual copy fallback and no submission to a server.
- FAQ and closing. Adapt faq-section and accordion for grouped questions and keyboard navigation. Use the cta-banner and footer-glow visual treatments for LinkedIn and footer navigation.
- Test all colour states including re-entry and the software fallback, the three gallery layouts, keyboard and touch controls, draft generation and three topics on desktop and mobile.

## Homepage motion and decision points

| Section | Visitor task and next step | GSAP recipe and timing |
| --- | --- | --- |
| #intro | Understand the offer, see the three finishes or open pricing or work | M049 + M025, staggered text, stroke drawing and a rotating ribbon settle over 4.8s. Scroll or move the pointer to turn the sculpture |
| #work | Explore three concept posters, rotate the project ring or switch to a list or open a demo | M010, plates lift and straighten on first entry over 1s. Light and tilt follow the pointer |
| #services | Compare the design, development and launch deliverables | M016, draft three original diagrams on entry with staggered stroke and symbol movement in 1.2s |
| #process | Follow the text-only collaboration from inquiry through launch | M006, line joins four numbered stops with scroll through the process |
| #pricing | Compare Mini at ₹499 and three larger packages, make a free card or select a brief | M036, raise the sun, move the boat, draw the dividers and reveal prices over 1.8s |
| #brief | Prepare an editable LinkedIn message locally, copy and send manually | M016, a rule extends below the recipient as the section enters from 90% to 52% of the viewport |
| #faq | Filter questions about pricing, collaboration and launch | M082, the robot gestures while the disclosure marks turn upright over 1.48s |
| #contact | Visit the profile and message by text | M048, an ink stroke signs off the page in 0.8s |

All visitors get the full sequence. Use native scrolling and a single indexed mesh with bounded resolution, no idle loop and a software fallback. Separate controls from illustrations. On mobile, centre the opening type, move the sculpture below it, stack the packages and switch to a vertical progress path. Each demo has its own plan in its route folder.

## Checks

Check desktop, tablet and narrow layouts, all three finishes, non-GPU rendering, keyboard focus, clipboard rejection, cross-route cleanup, social cards, production paths and the scroll sequence including reverse.

## First website edition

- Keep the showcase a place where a small business can test the work first. Add a starting price of ₹499 for a mini introduction with one contact link, subject to written agreement on LinkedIn. Keep the three full packages. Welcome smaller budgets in the hero, pricing, draft, FAQ and closing. Link the designer's separate portfolio on all four pages. Refresh the social graphics to match.
- Draw on the single-purpose small business profile in [HelloProfile](https://www.helloprofile.in/) and the material-led transitions of [MotionSites](https://motionsites.ai/). Make the scope tangible through a live preview of the visitor's mini page. Keep real content and interactions outside the art. Avoid quoting third-party subscriptions.
- Each demonstration gets its own automatic short transformation and a pass through each section. See the individual plans. Keep the sites quiet after the opening sequence and stop on explicit input. Keep user-selected states intact.

The postcard is the thread that runs through this edition. The work plates come to life in sequence, each with its own gesture. A drawing becomes a screen and a launch in Services. In Process an origami plane banks through a loop on the plotted path, flying from an idea to a published page. On tablet and phones the route and progress rail follow the actual order of the text. The flight reaches a layered alpine lake for the Mini offer. The same scenery becomes a free, downloadable card for a visitor’s business. A paper postmark and lines finish the LinkedIn letter, followed by answers and the designer's own portfolio. Use an indigo sky, a sun behind violet ridges, a little paper sail, bright peach light on the water and crisp white type. No photographs or third-party media. Keep the opening ribbon and its colour timing.

- The pricing sequence opens the scene over 1.5 seconds. The sun lifts from behind the peaks, reflections stagger and a folded boat glides to shore. Translate less on small screens. Use shared inline SVG shapes for the banner and a 1600 × 900 card that can be prepared entirely locally. See [21st's scroll story](https://contact_2a72bbaa.21st.dev/%40kedhareswer/components/alice-scroll-story) for layered movement and [URAMABUTA](https://www.landing.love/sites/uramabuta/) for changes of mood from chapter to chapter.
- Adapt the editable draft for four tiers and for a client bringing their own budget. Never overwrite hand-written drafts. Test the external portfolio URL, entering a smaller budget, a card download with long business details, native dialog focus and Escape, package switches and the social images.
