# Méridien • Solstice journal

A fictional timepiece for prospective clients to try at /meridian. Readers inspect the materials, select a dial, estimate wrist proportions and share a configuration. Only the designer contact opens LinkedIn. There is no store, endorsement or physical product.

## Direction and research

A collector's journal with a solstice theme. A gold astronomical instrument surrounds an original radial dial, framing the three seasonal colours. A twelve-column grid, minute tracks and high-contrast Cormorant Garamond type balance the weight of the slanted watch. In supporting sections, alternate bone technical paper, emerald-tinted light and brushed gold. The final spread pairs the selected finish with an enlarged watch crop. No photography or external graphics.

- [Rolex Datejust 41](https://www.rolex.com/watches/new-watches/datejust-41) separates its dial treatment, bracelet and movement into studies. Adapt the pacing into a three-frame loupe and an original illustration of how the parts work.
- [LANGE 1](https://www.alange-soehne.com/us-en/timepieces/lange-1) emphasizes balanced asymmetry and finish detail inside the movement. Give the title room alongside the diagonal case and show the bearing and spoke details of the gear train.

## Scenes

| Section | Question and next step | GSAP and trigger | Phone |
| --- | --- | --- | --- |
| #solstice | Which model? Inspect the watch and select a finish. | M049 on mount, watch and orbital engraving settle over 1.7 s, a highlight traverses the crystal while the hands advance. | A compact portrait above the title. |
| #design | Which proportions? Compare the sketch with the dimensions. | M016 technical lines draw over top 90% → center 57%. | Diagram below the copy. |
| #dial | How does the finish catch the light? Step between three close-ups. | M026 lens travels 1.11× → 1× with scroll. | 1.04×, gallery above its caption. |
| #movement | How do the gears engage? Follow the wheels. | M018 wheels turn at their pitch ratio, top 85% → bottom 25%. | Half the angle. |
| #finishes | Which colour? Set the dial using the named finishes. | M081 separators draw from left in 0.8 s at top 85%, colours blend on selection. | Shorter rule draw. |
| #fit | Will it fit? Compare the dial with a wrist silhouette. | M083 ruler ticks settle in 0.85 s at top 85%. | Shorter travel. |
| #specifications | What is included? Inspect the profile and technical sheet. | M082 data rows stagger into alignment over 0.95 s at top 86%. | A narrower offset. |
| #selection | How can I revisit it? Copy a colour-specific link. | M048 framing rule opens from centre at top 91% over 0.85 s. | Centered title above the close-up. |

Build from the original watch and reusable inline SVG pieces. A single drawing supplies changing dial colours to all the views. Keep the whole watch under 600 source elements. Keep animation finite or tied to ordinary scroll and use visible focus and text equivalents. Verify the hero, scroll, reverse, resize, keyboard, swatches, fit, sharing, routes and full-page designs with timed observations in Chromium. Log the results in checks.md.

## Collector's edition

Carry the engraved dial into the navigation, controls and final colophon. Use [Aceternity Compare](https://ui.aceternity.com/components/compare) and the [21st.dev comparison slider](https://docs.21st.dev/%40diceui/components/compare-slider) as interaction references. The comparison view uses two original watch renderings precisely registered at the same scale, a native range control, and independently selectable finishes. The current selection is unchanged until the reader chooses a side. The separate overlay is a short comparison task, so keep it to that one decision. Test focus restoration, dragging by mouse and touch, arrow keys, changing pairs, sharing and Escape dismissal.

Adapt [Magic UI Shine Border](https://magicui.design/docs/components/shine-border) to a single reflection across the chosen dial control and the comparison edge. The editorial type at the end is informed by the large footer treatment in [Land-book's Bellavista Framer listing](https://land-book.com/websites/94430-bellavista). Keep each effect short and preserve the ordinary page scroll. The opening chapter introduces the dial and framing, the drawing chapters label key measurements, the loupe has three direct jumps, and the closing chapter follows the chosen watch. Give the chapter bar a progress scale and a current location. Preserve keyboard and touch alternatives to every interaction.

## Daylight and moonlight

For the fourth edition, give the Solstice two lighting studies. A warm orbital flare tracks across the opening behind the watch and settles in 2.2 seconds. A day/night switch outside the illustration changes the light and reveals luminous hour markers and hands. Use native radio inputs with a sliding metal indicator, thumb-sized targets and no automatic switching between user choices. Share the same case drawing across studies. Both lighting modes keep dial comparison available.

The free [designs.here components](https://github.com/designs-here/designs.here/blob/main/src/data/designs.ts) and [backgrounds](https://github.com/designs-here/designs.here/blob/main/src/data/backgrounds.ts) inform these adaptations to the journal.

- **eclipse** and **night-sky** provide the radial falloff, single orbiting light source and three depths of star marks. Render the light with layered gradients and animate the orbit with GSAP. A second original vector layer supplies the lume.
- **segmented-control**, **tooltip**, **rim-button** and **mobile-nav** lend a raised light selector, finish labels on keyboard focus or hover, a gold brushed edge on actions and a three-bar menu with staggered chapter links.
- **tabs** gives the loupe an underline sliding between three details with keyboard navigation. **option-cards** turns the finish list into a radio group with enlarged textured dial samples. **input-affix** and **slider** pair a width field and unit with the measuring scale and live conversion. **toast** confirms a copied finish. **footer-glow** backlights the signature with the selected colour.

Preserve the eight scenes and their scroll distances. Verify the two light settings, all three finishes, keyboard and touch controls, range edges, component navigation, clipboard state, dialog, Escape, focus restoration, contrast and narrow layouts on a local development build.

## Solstice in motion • fifth edition

A visitor should see all three finishes without making a selection, then be able to take apart the design through seven small visual studies. Keep the 38 mm case at the same scale across finishes, let the light move over the dial and bring each scene to rest.

- [Grand Seiko’s Light & Shadow](https://www.grand-seiko.com/ph-en/worldofgrandseiko/aboutgrandseiko/the-spirit-of-japanese-craftsmanship/light-shadow/index) informed the shifting contrasts between polished surfaces and satin grain. [Rolex dial-making](https://newsroom.rolex.com/watchmaking/features/dials) informed the angled light following the engraved rays and the sketch-to-case reveal.
- [Aceternity Lens](https://ui.aceternity.com/components/lens) inspired a second, magnified vector crop that can travel across each surface. [Mechanical Watch by Bartosz Ciechanowski](https://ciechanow.ski/mechanical-watch/) inspired an extra turn of the meshed wheels, showing how those tooth counts translate to angular displacement. Retain the earlier designs.here interactions and draw the new elements in the same original coordinates.

| Scene | Interaction and movement |
| --- | --- |
| Solstice | Present Forêt, Minuit, Bordeaux and return to Forêt within 4.8 s. Swing the orbital light and case at different speeds, carry a glint along the bezel, rotate the sunray reflection and let the dial and setting change together. Repeat after a complete exit and return. Honour a shared finish and yield immediately to manual controls. |
| Proportion | Trace the dimension lines, reveal a partial rendering inside the drafted face and let the visitor drag the transition or use arrow keys. |
| Under the loupe | Retain the three macro studies and add a movable 2× lens with keyboard and touch access. |
| Movement | Keep the linked scroll rotation. Mark a spoke on each wheel and let a visitor advance the large wheel one turn to see the smaller move one and a half turns in reverse. |
| Finishes | Set the watch inside a graduated gold halo and rotate the case into position on each choice. Keep colour comparison and reference numbers. |
| Fit guide | Offer a range of skin tones beside the wrist-width preview. Keep the scales and live proportions. |
| Specifications | Trace a side elevation and pair the six rows with an imperial conversion and selected dial name. |
| Selection | Bring the watch into the light on scroll. Offer a locally generated portrait print in the selected colour and preserve the sharing fallback. Credit the designer and link to the personal portfolio and LinkedIn in the footer. |

Test mobile and desktop widths, deep links, interruption, re-entry and every new control. Verify the exported artwork separately from the page. No additional imagery or runtime packages.
