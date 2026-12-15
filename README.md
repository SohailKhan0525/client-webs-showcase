# Zaheer • Web design and development

A Next.js portfolio with three independent, interactive concept websites. Each URL has a custom social preview. All project inquiries go to [Mohd Zaheer Uddin on LinkedIn](https://www.linkedin.com/in/mohd-zaheer-uddin-166b3b356/).

| Path | Experience |
| --- | --- |
| / | Animated sapphire, jade and rose-gold ribbon, grid, carousel and list views, pricing from ₹999 and an editable LinkedIn draft |
| /daybreak | Animated café mascot, illustrated menu, shareable and printable ticket, pour-over guide, bloom timer and brew calculator |
| /meridian | Day and night watch lighting, loupe, draggable dial comparison, shareable finishes and fit guide |
| /phase | Audio-reactive sculpture, playable synth, live note writing and undo, loop editor, full-screen listening room and WAV export |

## Development

Use Node 24 and npm. Run `npm ci` followed by `npm run dev` and open http://localhost:3000. Run `npm run check` for TypeScript, then `npm run build` and `npm start` to test the production bundle. The dev and build commands generate four 1200 × 630 link previews and a 1200 × 1500 [LinkedIn showcase](https://zaheer-websites.vercel.app/social/zaheer-showcase.png) from the artwork and typefaces before starting Next.js. There are no API keys or external media downloads at runtime.

For Vercel use the Next.js preset, repository root, npm and the package build script. The metadata uses Vercel's production host. Set VERCEL_PROJECT_PRODUCTION_URL to your own host without the protocol if deploying elsewhere.

## Content and behavior

- Change names, package descriptions and prices in [app/projects.ts](app/projects.ts). Change the profile URL in [app/shared.ts](app/shared.ts). The prices are suggested INR starting points. Confirm each scope and quote individually.
- The brief is assembled locally. No inquiry is sent by the website. Visitors copy the draft and send it themselves through LinkedIn.
- Phase generates sound after a user action, renders loops in the browser and stops playback on departure. It does not upload recordings.
- The demos are original portfolio concepts. They do not accept orders, payments or reservations.

See [the design plan](design-plan.md), [designs.here usage](design-sources.md), [motion inventory](motion-manifest.json) and [test notes](verification.md). Each concept directory has its own plan and browser observations.

## Dependencies

Next.js and React are MIT licensed. Lucide uses the ISC license. Fontsource distributes these typefaces under the SIL Open Font License. GSAP and its React integration are covered by the [GSAP Standard License](https://gsap.com/standard-license/). The original artwork is implemented with JSX, inline SVG, Canvas and WebGL.
