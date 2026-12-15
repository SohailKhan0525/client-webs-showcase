# Méridien • premium showcase route

A fictional watch design for prospective clients to try on /meridian. Visitors can inspect the materials, select a finish, estimate wrist proportions, and share a configuration. No store, endorsements, measured performance or physical product. The identity and dimensions are design decisions for this concept. Only the designer contact opens LinkedIn.

A twelve-column editorial layout references a watch dial. Fine minute-track marks, eleven-hour angled lines and thin gold rules contrast with high-contrast Cormorant Garamond display type and tiny tracked DM Sans labels. Leave generous space for the polished watch. Dark green spot lighting, bone paper technical sections and a dark closing spread. Product-led hierarchy and a restrained navigation follow principles studied on Apple, asymmetry and clear alignment follow Stripe. The watch and optical construction are original.

| Section | Question and next action | GSAP and trigger | Mobile and reduced |
| --- | --- | --- | --- |
| #solstice | Which model? Read name, inspect the watch, choose dial or discover its design. | M049 entrance 1.25 s, macro watch 1.07× → 1×, text settles 20 px. | 9 px, 1.03× or still |
| #design | What defines it? Read the sketch and compare proportions. | M016 technical lines draw over top 90% → center 57%. | shorter travel or fully drawn |
| #dial | How does the face catch light? Inspect a detail and cycle views. | M026 initial view 1.11× → 1× with scroll through the spread. | 1.04× or still |
| #movement | What drives the hands? Follow the gear engagement. | M018 paired gears turn at their pitch ratio on scroll from top 85% → bottom 25%. | less rotation or still |
| #finishes | Which color? Set the dial using named swatches tied to the main illustration. | M081 line separators draft from left in 0.8 s at top 85%. | shorter duration or still |
| #fit | How large would it look? Compare the dial with a wrist silhouette. | M083 measuring ticks settle in 0.85 s at top 85%. | shorter travel or still |
| #specifications | What is included? Read a technical sheet and inspect details. | M082 data rows stagger into alignment over 0.95 s at top 86%. | reduced offset or still |
| #selection | How to revisit a selection? Copy a color-specific link, view the concept information and contact designer. | M048 framing rule opens from center at top 91% over 0.85 s. | shorter duration or still |

Build a faceted, radial dial with twelve polished applied markers and a set of physical links, using reused inline SVG groups for repeated geometry and fewer than 600 source elements per full watch. The light plays across brushed metal and changes with dial finish. Mechanical drawing resolves into the case profile and dimensions, opposing cogs turn together, and the dial shrinks in proportion to the wrist. Include text equivalents and preserve native vertical scrolling throughout. No storefront, no request for private data.

Build order and checks • Start with the watch, then the responsive route and interactions, then scoped GSAP and CSS polishing. Check narrow, mid and large Chromium renders, slow and fast scroll in both directions, final and midpoint graphic states, keyboard contrast and behavior, color synchronization, fragment navigation, sharing, reload, resize, reduced motion, script failure, route return, and console. Record in checks.md.
