# Zaheer • Web design and development

A Next.js portfolio with three independent, interactive concept websites. Each URL has a custom social preview. All project inquiries go to [Mohd Zaheer Uddin on LinkedIn](https://www.linkedin.com/in/mohd-zaheer-uddin-166b3b356/).

| Path | Experience |
| --- | --- |
| / | Animated sapphire, jade and rose-gold ribbon, grid, carousel and list views, four options from ₹499, a free illustrated business card maker and a budget-aware LinkedIn draft |
| /daybreak | Three-drink opening, temperature-based recommendations, illustrated menu, shareable and printable ticket, pour-over guide, bloom timer and brew calculator |
| /meridian | Automated dial showcase, crystal glint, movable loupe, draggable dial comparison, fit and skin tone previews, shareable finishes and watch portrait export |
| /phase | Three silent sculptures, audio-reactive synth, piano roll, tap tempo, pattern editing, listening room and WAV export with repeat options |

## Development

Use Node 24 and npm. Run `npm ci` followed by `npm run dev` and open http://localhost:3000. Run `npm run check` for TypeScript, then `npm run build` and `npm start` to test the production bundle. The dev and build commands generate four 1200 × 630 link previews and a 1200 × 1500 [LinkedIn showcase](https://zaheer-websites.vercel.app/social/zaheer-showcase.png) from the artwork and typefaces before starting Next.js. There are no API keys or external media downloads at runtime.

For Vercel use the Next.js preset, repository root, npm and the package build script. The metadata uses Vercel's production host. Set VERCEL_PROJECT_PRODUCTION_URL to your own host without the protocol if deploying elsewhere.

## Content and behavior

- Change names, package descriptions and prices in [app/projects.ts](app/projects.ts). Change the LinkedIn and [personal portfolio](https://mohdzaheeruddin0525.vercel.app/) URLs in [app/shared.ts](app/shared.ts). The prices are suggested INR starting points. Confirm each scope and quote individually.
- Mini starts at ₹499 for a short introduction and a contact link. Simple starts at ₹999 for a four-section page. Premium starts at ₹3,999 and Immersive at ₹9,999. The optional budget field accepts whole rupees, including amounts under ₹499. The contact link remains available at any amount.
- The free card is a 1600 × 900 PNG. The illustration, text and download are generated on the visitor’s device. Only the business name and description are used if the visitor asks to carry those details to the brief.
- The brief is assembled locally. No inquiry is sent by the website. Visitors copy the draft and send it themselves through LinkedIn.
- Phase generates sound after a user action, renders loops in the browser and stops playback on departure. It does not upload recordings.
- The demos are original portfolio concepts. They do not accept orders, payments or reservations.

See [the design plan](design-plan.md), [designs.here usage](design-sources.md), [motion inventory](motion-manifest.json) and [test notes](verification.md). Each concept directory has its own plan and browser observations.

## Dependencies

Next.js and React are MIT licensed. Lucide uses the ISC license. Fontsource distributes these typefaces under the SIL Open Font License. GSAP and its React integration are covered by the [GSAP Standard License](https://gsap.com/standard-license/). The original artwork is implemented with JSX, inline SVG, Canvas and WebGL.
