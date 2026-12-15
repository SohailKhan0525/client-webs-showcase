# Daybreak café • /daybreak

A standalone concept for people deciding which drink to try and how to brew one at home. Visitors can move between the menu and a personal match without an account. All sites returns to the designer’s portfolio, and the sole inquiry link opens Mohd Zaheer Uddin’s LinkedIn profile.

## Design

Bring a vintage diner’s paper sleeve to life. Use a field of sunny yellow, cream ink shadows, tomato accents and deep espresso outlines. The mascot steps in front of a printed sunrise above a gently rippling two-row check. A hand-drawn menu illustrates eight distinct drinks, with the chosen drink reappearing on a ticket. Cream and green grounds separate the espresso and pastry chapters, and the roast landscape echoes the printed bag. Fraunces gives the titles generous curves above DM Sans details. Use a twelve-column desktop frame, an asymmetrical hero and a single reading column at phone sizes.

Trade Coffee’s [personalized coffee guidance](https://www.drinktrade.com/) informed the quick matching flow. La Colombe’s [featured drinks and categories](https://www.lacolombe.com/) informed the transition from a browsable café menu to a single drink story. All art, wording, identity and motion are authored for this concept.

| Section and visitor question | Content and action | GSAP recipe and trigger | From → to, duration or distance |
|---|---|---|---|
| #morning • What’s brewing? | Cup in front of the sunrise, jump to drinks | M049 on mount, M007 on scroll | Print layers register, cup lands and blinks, then rays settle within 2s. Waving checks travel with scroll. |
| #menu • What’s on the menu? | Filter eight illustrated drinks by temperature | M081 on entry | Rule extends, drinks land with a stagger in 1s |
| #match • What would I like? | Choose flavor and temperature, read a menu ticket | M050 on entry | Ticket slips into place and stamp turns in 1s |
| #special • What’s the house specialty? | Layered glass, spritz proportions and method | M010 on scroll | Ice, cream and coffee settle across half a viewport |
| #bakery • What goes well with it? | Three pastries with drink pairings | M082 on entry | Illustrated bakes settle one by one, 0.8s |
| #roast • Which coffee should I use? | House blend bag, landscape and origin notes | M025 on scroll | Two beans rotate toward the bag over half a viewport |
| #brew • How much coffee do I need? | Adjust a pour-over recipe and follow the steps | M006 on entry | Brewing sequence traces through numbered marks, 0.9s |
| #questions • How can I adapt a drink? | Preparation and substitutions in native disclosures | M081 on entry | Staggered rules extend across disclosure stack, 0.8s |

The same finite and scroll-driven animations run on every device. Layout adapts to the available viewport. A ResizeObserver keeps ScrollTrigger measurements current after changes to the page’s height.

## Storyboard and checks

Author geometric details in SVG, with bounded decorative paths and no interactive elements inside illustrations. The smiling cup moves into the sunrise, the edges of the paper bend into checks, and each menu notation becomes a personalized order ticket. The spritz and roast bag use layered artwork to explain ingredients and flavor. Verify rendering, keyboard navigation, full and reversed scrolling, drink matching, serving updates, no horizontal overflow, control-free art, hydration and axe results in Chromium.
