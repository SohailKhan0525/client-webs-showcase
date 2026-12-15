# Daybreak coffee concept • /daybreak

A one-page café concept for guests deciding what to drink, and for independent businesses exploring a simple site with a distinctive identity. Explore a fictional seasonal menu, get a drink suggestion, and learn to brew it at home. No physical shop, online orders, or fabricated reviews. Return to the portfolio via All sites, or use the designer's LinkedIn profile for text messages.

## Look and feel

A vintage diner paper sleeve comes to life. A scooting cup in red high-tops gets the first laugh, and the same ink and cream shapes recur in illustrated drinks, a breakfast pastry, and a bag of beans. High-weight Fraunces lends generous curves to the wordmark and short headlines, with readable DM Sans for the menu. Deep espresso ink anchors a sunny yellow field and tomato accents. The desktop composition uses a shared 12-column frame, asymmetric splits, broad horizontal bands and breathing room between strong focal points. Below tablet width it folds into short single-column chapters. Adapt the art-first hierarchy of Apple and the playful graphic continuity of Figma to a diner menu.

## Sections and motion

| Section and visitor question | Content, composition and action | GSAP recipe and trigger | From → to, duration or distance |
|---|---|---|---|
| #morning • What's brewing? | Hero with walking cup, jump to drinks | M049 on mount | Cup lands from a slight counter tilt and action marks pop into place, 1.1s |
| #menu • What's on the menu? | Filter a ruled list of coffee, coolers and non-coffee drinks | M081 on entry | Rule extends left to right, 0.65s |
| #match • What would I like? | Choose flavor and temperature, read a menu suggestion | M050 on entry | Sunny stamp scales and turns into place, 0.8s |
| #special • What's the house specialty? | Large illustrated glass beside an ingredient breakdown | M010 on scroll | Layers drop together across half a viewport |
| #bakery • What goes well with it? | Pastry and drink pairings in a short row | M082 on entry | Illustrated bakes settle one by one, 0.8s |
| #roast • Which coffee should I use? | House blend bag and two origin notes | M025 on scroll | Beans rotate and slide toward bag over half a viewport |
| #brew • How much coffee do I need? | Adjust a pour-over recipe and follow the steps | M006 on entry | Brewing sequence traces through numbered marks, 0.9s |
| #questions • How can I adapt a drink? | Common substitutions and tips in native disclosures | M081 on entry | Staggered rules extend across disclosure stack, 0.8s |

Mobile reduces travel and preserves natural scrolling. Reduced motion uses the same final poses and no autoplay. Each treatment will be checked with timed transform samples and full-page scroll through desktop and phone viewports. No prop blocks navigation, selection, or a focus target. A ResizeObserver keeps ScrollTrigger measurements current when content changes.

## Storyboard and checks

All the art is original inline SVG using a shared rounded ink outline, solid fills, no external textures, and fewer than 140 primitives per scene. The smiling cup takes a confident step, its gloved hand making the peace sign. Cream and coffee layers ease into one glass. A pair of beans move toward their finished blend. Text captions or accessible names describe each scene. Build the illustrations, semantic sections, menu and recipe interactions, then add scoped motion. Verify keyboard navigation, full and reversed scrolling, mobile and desktop layouts, reduced motion, re-entry, control-free art, hydration, and code quality in Chromium.
