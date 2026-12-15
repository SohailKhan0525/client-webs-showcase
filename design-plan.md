# Zaheer's web design portfolio

People arriving from LinkedIn can open three functioning concept sites, match their own brief to a starting budget, and contact Mohd Zaheer Uddin by text on LinkedIn. The concepts demonstrate possibilities. They are not commissioned work. The sole contact is the supplied profile. No forms submit information.

## Composition

Use an off-white gallery with an ink wordmark and a cobalt monogram. A single italic serif phrase and a hand-drawn ink accent soften the closely spaced sans headlines. Draw the eye from the centered introduction into three original posters sharing a baseline and equal space. Their yellow, deep green and midnight palettes are previews of the respective sites. Plain language captions, legible text and an explicit price comparison let someone act without decoding a style label. Use broad gutters, a 12-column grid, a single stacked column on phones and restrained rules in supporting sections. Product-led comparison and clear navigation take cues from Apple. Grid continuity and a single accent draw on Stripe. Use an artist's signature stroke for an original framing motif.

## Routes

The portfolio lives at /. Daybreak at /daybreak is a one-page coffee shop with a drink finder and brew calculator. Méridien at /meridian is a watch showcase with interactive finishes and a fit guide. Phase at /phase is a Web Audio instrument with a playable sequencer and export. Each route has an independent design, eight chapters, storyboard, responsive behavior and a motion table in its own app subdirectory's plan.md.

## Homepage content and motion

| Selector | Visitor question, composition and next step | GSAP recipe, trigger, from → to and timing |
| --- | --- | --- |
| #intro | Who makes the work? Centered offer, name and LinkedIn availability above live examples. | M049 on mount, words settle from 14px, blue ink draws in 0.82s |
| #work | What does each tier feel like? Open a concept from a row of three color posters. | M010 on mount, stagger from 0.97 scale and a small offset to the baseline in 0.85s |
| #services | What's included? Review the design, build and launch deliverables. | M050 on entry, symbols turn into place in 0.75s |
| #process | How can I give feedback by text? Follow a written project from first message to launch. | M006 line extends across steps as top passes 84% to 32% of viewport |
| #pricing | Which scale suits my budget? Compare base costs and use a scope as the starting point for an inquiry. | M036 on entry, separators draw from left to right over 0.85s |
| #brief | What should I send? Put together a short LinkedIn inquiry and copy the text locally. | M016 on scroll, strokes trace across the note as it passes 90% to 52% of viewport |
| #faq | What's separate? Expand specific questions on ownership, hosting and timing. | M082 on entry, pluses rotate a quarter turn in 0.8s |
| #contact | Where can I reach Zaheer? Sign off with a direct profile link and instructions for messaging. | M048 on entry, end flourish draws in 0.8s |

Small viewports reduce offsets and stack the grid. Reduced motion shows the completed layout with no GSAP timeline. Check the timing with live computed transforms and stroke values in Chromium at phone, tablet and desktop widths. Verify keyboard, back/forward and slow/fast reversed scrolling, no-JS content, reduced motion, menu actions, clipboard fallback and profile URLs.

## Illustration and delivery

The same cup, watch and synth ring resolve into an ordered gallery from three slightly displaced printing plates. Their captions identify the examples in text. Reuse the routes' vector geometry and a bounded CPU render, no repeating loop. A few short paths leave an ink signature. Keep real actions outside the art. Start with layout, metadata and reusable graphics, build comparison and local brief tools, then add motion, inspect production builds and deploy a verified commit to Vercel.
