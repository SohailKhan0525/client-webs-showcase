# Daybreak café • /daybreak

A standalone concept for people deciding which drink to try and how to brew one at home. Visitors can move between the menu and a personal match without an account. All sites returns to the designer’s portfolio, and the sole inquiry link opens Mohd Zaheer Uddin’s LinkedIn profile.

## Design

Bring a vintage diner’s paper sleeve to life. Use a field of sunny yellow, cream ink shadows, tomato accents and deep espresso outlines. The mascot steps in front of a printed sunrise above a gently rippling two-row check. A hand-drawn menu illustrates eight distinct drinks, with the chosen drink reappearing on a ticket. Cream and peach grounds separate the espresso and pastry chapters, and the roast landscape echoes the printed bag. Fraunces gives the titles generous curves above DM Sans details. Use a twelve-column desktop frame, an asymmetrical hero and a single reading column at phone sizes.

Trade Coffee’s [personalized coffee guidance](https://www.drinktrade.com/) informed the quick matching flow. La Colombe’s [featured drinks and categories](https://www.lacolombe.com/) informed the transition from a browsable café menu to a single drink story. All art, wording, identity and motion are authored for this concept.

| Section and visitor question | Content and action | GSAP recipe and trigger | From → to, duration or distance |
|---|---|---|---|
| #morning • What’s brewing? | Cup in front of the sunrise, jump to drinks | M049 on mount, M007 on scroll | Print layers register, cup lands and blinks, then rays settle within 2s. Waving checks travel with scroll. |
| #menu • What’s on the menu? | Filter eight illustrated drinks by temperature | M081 on entry | Rule extends, drinks land with a stagger in 1s |
| #match • What would I like? | Choose flavor and temperature, read a menu ticket | M050 on entry | Ticket slips into place and stamp turns in 1s |
| #special • What’s the house specialty? | Layered glass, spritz proportions and method | M010 on scroll | Soda, coffee and citrus settle across half a viewport |
| #bakery • What goes well with it? | Three pastries with drink pairings | M082 on entry | Illustrated bakes settle one by one, 0.8s |
| #roast • Which coffee should I use? | House blend bag, landscape and origin notes | M025 on scroll | Two beans rotate toward the bag over half a viewport |
| #brew • How much coffee do I need? | Adjust a pour-over recipe and follow the steps | M006 on entry | The dripper pours as step numbers settle, 1.32s |
| #questions • How can I adapt a drink? | Preparation and substitutions in native disclosures | M081 on entry | Staggered rules extend across disclosure stack, 0.8s |

The same finite and scroll-driven animations run on every device. Layout adapts to the available viewport. A ResizeObserver keeps ScrollTrigger measurements current after changes to the page’s height.

## Storyboard and checks

Author geometric details in SVG, with bounded decorative paths and no interactive elements inside illustrations. The smiling cup moves into the sunrise, the edges of the paper bend into checks, and each menu notation becomes a personalized order ticket. The spritz and roast bag use layered artwork to explain ingredients and flavor. Verify rendering, keyboard navigation, full and reversed scrolling, drink matching, serving updates, no horizontal overflow, control-free art, hydration and axe results in Chromium.

## Illustrated ticket edition

Daybreak’s drink menu doubles as a way into the ticket builder. A visitor selects one of eight drinks and one of three pastries, or skips the pastry. The displayed total uses illustrative rupee prices, informed by [small café menu ranges](https://menudekho.co.in/blog/cafe-menu-list-with-prices/) and a [coffee chain sample](https://sutocafe.com/wp-content/uploads/2026/02/suto-smart-menu.pdf). A copyable URL restores this specific ticket without an account, and the printed layout fits just the receipt on a sheet. Everything runs locally. No orders, payment or messages are submitted.

On top of the existing scroll choreography, shift the original cup, sun and pastries by pointer position, drawing on [Aceternity’s 3D card](https://ui.aceternity.com/components/3d-card-effect). Apply the sequencing principle behind [Magic UI’s animated list](https://magicui.design/docs/components/animated-list) to the filtered menu. Roll the total toward its next value with a 380 ms tween, inspired by [the number ticker](https://magicui.design/docs/components/number-ticker). Preserve an immediate accessible number. Rotate the plus marks on softly opening native disclosures in the spirit of [21st’s accordion examples](https://21st.dev/community/components). Keep the little responsive lifts supplementary so every feature is still directly usable by touch and keyboard.

Display a café ribbon above the headline, align paper checks and registration marks, and let a handful of hand-drawn beans float into place. Extend the print palette below the fold with a round illustrated fruit label, stylized tasting notes and a new dripper diagram. Test all pairings, fallback copy, print isolation, URL restoration, rapid filtering, mobile access and desktop movement.

## Sunrise print edition

Rework the café as a vintage two-colour screen print. The light over the counter rolls into small dots around the cup. Broader amber hills link the hero to the coffee farm. Reuse the dot scale on the menu button and closing credit. Keep all illustrative shapes outside the functional controls. Source studies use the [public designs.here designs](https://github.com/designs-here/designs.here/blob/main/src/data/designs.ts) and [background catalogue](https://github.com/designs-here/designs.here/blob/main/src/data/backgrounds.ts).

- Translate [dither-wave](https://designs.here/designs/dither-wave/) and [halftone-drift](https://designs.here/designs/halftone-drift/) into tiled SVG dot rows in a rolling horizon with a finite GSAP rise. Adapt [dither-button](https://designs.here/designs/dither-button/) for the direct menu action.
- Bring [mobile-nav](https://designs.here/designs/mobile-nav/) to the café header. Fold its toggle into a cross, reveal links in sequence and close on Escape, outside input or link choice.
- Adapt [segmented-control](https://designs.here/designs/segmented-control/) to the temperature filters and [option-cards](https://designs.here/designs/option-cards/) to an illustrated bakery selector. Keep all ticket links, item prices, print and clipping behavior.
- Apply [stepper](https://designs.here/designs/stepper/) and [progress-bar](https://designs.here/designs/progress-bar/) in a hands-on pour-over guide, including a user-started 30-second bloom timer. Keep the full recipe visible throughout. Carry [faq-section](https://designs.here/designs/faq-section/) into two groups of coffee questions, and [cta-banner](https://designs.here/designs/cta-banner/) into a screen-printed, signed closing spread.
- Retain the eight timed chapter movements. Verify all additions by keyboard, print simulation and multiple browser widths. Inspect the header and animated art on mobile and desktop.

## Daybreak in three pours

The café opening becomes a short character film. Ice and a striped straw introduce an oat latte. A wheel of citrus rolls in and the cup becomes a spritz. On a second skip, the original cream coffee cup catches its lid, winks and waves. The same mascot and readable message remain throughout. Full exit and return replays the sequence. The story pauses when its section is offscreen or the document is hidden. The server view, shared gallery and social card keep the familiar takeaway silhouette.

[Bean Wandering](https://nicoleweberdesign.com/projects/bean-wandering/) informed the link between the brand name, mascot and packaging. [Café Olé](https://www.behance.net/gallery/220571581/Caf-Ol-Brand-Motion-Identity) informed the shared timing of type and character acting. [Blue Bottle’s brewing guides](https://bluebottlecoffee.com/brew-guides) inspired keeping actionable measurements and timing beside the brew illustration. All scenes and poses are original SVG and the transforms respond to one short GSAP timeline.

| Section | Story and interaction | Motion |
| --- | --- | --- |
| #morning | Iced oat latte, citrus spritz and the house cup each get their own colour, garnish, orbiting props and eyebrow. Keep navigation and actions still. | M049, mint to peach to sunshine in under 5 s. Shorter mobile jumps. M007 checkerboard follows scroll. |
| #menu | Read the illustrated order board, filter by temperature or let the café choose a drink from that selection. | M081, numbered dividers and cups assemble on entry. |
| #match | Ticket art shows the actual pastry beside the selected cup. Printed registration and a perforated edge frame the reusable takeaway receipt. | M050 stamp and slip, repeat the cup and pastry arrival on changes. |
| #special | Scale the spritz ingredients for friends and watch the orange garnish turn onto the drink. Keep a separate action for the single-drink sample ticket. | M010 scroll-linked glass assembly, fruit and bubbles. |
| #bakery | Each bake lands on checked paper framed by crumbs with a paired coffee illustration. | M082 staggered bakery reveal, then crumbs settle around each napkin. |
| #roast | Botanical art connects the blend's hazelnut and apple flavours to an illustrated bag at sunrise. | M025 a sun and ridges rise as the two beans settle during scroll. |
| #brew | Follow the three steps under a dripper that shows the current stage. Preserve the manual timer and serving calculator. | M006, pour and fill then step-specific glow, water or steam. |
| #questions | A small steam question mark introduces the café guide. One answer stays open at a time. Credit the maker with compact portfolio and LinkedIn links at the close. | M081, drawn steam and staggered rules, followed by a printed horizon. |

Verify all three poses on a browser clock, the final still, re-entry and selective API input. Check that changing a drink or pastry, scaling a recipe and opening an answer never plays the hero again. Check print, keyboard access and 320–1440 px geometry.
