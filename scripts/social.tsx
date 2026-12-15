/**
 * Build deterministic link previews offline, using the same typefaces and
 * original illustrations as the four routes. Nothing here runs in the browser.
 */
import { mkdir } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { create, type Font } from "fontkit";
import sharp from "sharp";
import Cup from "../app/daybreak/Cup";
import { Morning } from "../app/daybreak/Art";
import { Mark, Orbit } from "../app/phase/Signals";
import Watch, { mark } from "../app/meridian/Watch";
import { Current } from "../app/Current";
import { projects } from "../app/projects";
import { paintRibbon } from "../app/ribbon";
import { renderMetal } from "../app/phase/metal";

const face = (moduleName: string) => create(readFileSync(require.resolve(moduleName))) as Font;
const load = (family: string, weight: number) => {
  const name = `@fontsource-variable/${family}/files/${family}-latin-wght-normal.woff2`;
  return face(name).getVariation({ wght: weight });
};
const dm = load("dm-sans", 750);
const label = load("dm-sans", 550);
const playful = face("@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2").getVariation({
  wght: 890,
  SOFT: 90,
  WONK: 1,
  opsz: 64,
});
const classic = load("cormorant-garamond", 500);
const geometric = load("space-grotesk", 600);
const italic = face("@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff");

// Outline glyphs before rasterization so even a host with no system fonts
// reproduces the wordmarks and watch engravings.
function text(font: Font, value: string, size: number, tracking: number, color: string) {
  const run = font.layout(value);
  const scale = size / font.unitsPerEm;
  let x = 0;
  const paths = run.glyphs.map((glyph, index) => {
    const { xOffset, yOffset, xAdvance } = run.positions[index];
    const transform = `translate(${x + xOffset} ${yOffset})`;
    x += xAdvance + tracking / scale;
    return <path key={index} d={glyph.path.toSVG()} transform={transform} />;
  });
  const width = x * scale - tracking;
  function at(left: number, baseline: number, center = false) {
    const origin = left - (center ? width / 2 : 0);
    return (
      <g fill={color} transform={`translate(${origin} ${baseline}) scale(${scale} ${-scale})`}>
        {paths}
      </g>
    );
  }
  return { width, at };
}

const blue = "#6895ff";
const ink = "#f9faff";
const coffee = "#301c16";
const butter = "#ffdc65";
const red = "#e43f21";
const gold = "#f4dcac";

function Spotlight({ green = false }: { green?: boolean }) {
  const id = green ? "forest" : "midnight";
  return (
    <>
      <defs>
        <radialGradient id={id} cx="55%" cy="48%" r="55%">
          <stop stopColor={green ? "#33624d" : "#322982"} />
          <stop offset="1" stopColor={green ? "#071d18" : "#070816"} />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </>
  );
}

function Home() {
  const headline = text(dm, "Websites with", 90, -4.68, ink);
  const flourish = text(italic, "character.", 131, -3, "#bbd9ff");
  return (
    <>
      <defs>
        <radialGradient id="tint" cx=".78" cy=".45" r=".48">
          <stop stopColor="#193783" />
          <stop offset="1" stopColor="#080a11" />
        </radialGradient>
        <radialGradient id="globe" cx=".32" cy=".23" r=".75">
          <stop stopColor="white" />
          <stop offset=".27" stopColor="#628aff" />
          <stop offset=".64" stopColor="#1536fb" />
          <stop offset=".9" stopColor="#102282" />
          <stop offset="1" stopColor="#8a9fff" />
        </radialGradient>
        <linearGradient id="chrome" x1=".4" y1=".2" x2=".75" y2=".86">
          <stop stopColor="#fff" />
          <stop offset=".3" stopColor="#91a6dc" />
          <stop offset=".46" stopColor="#0d1648" />
          <stop offset=".5" stopColor="#364dbc" />
          <stop offset=".6" stopColor="#b7d4ff" />
          <stop offset=".75" stopColor="#fff" />
          <stop offset="1" stopColor="#617aff" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#tint)" />
      <Current id="track" />
      <g transform="translate(68 66)" fill={blue}>
        <path d="M9 2h33l-7.5 7.6h-29zM2 38l27-26h11L21 30.4h18.5L36 38z" />
        <path d="M3 28.4 19.8 12h5L1 35.3z" />
      </g>
      {text(dm, "Zaheer", 37, -2, ink).at(122, 99)}
      <circle cx="242" cy="96" r="3.5" fill={blue} />
      {headline.at(66, 271)}
      {flourish.at(66, 386)}
      <path
        transform={`translate(78 403) scale(${flourish.width / 340} 1)`}
        d="M4 19Q143 -4 334 8Q224 4 96 20"
        stroke={blue}
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {text(label, "Web design & development", 29, -0.9, ink).at(72, 517)}
      {text(dm, "From", 30, -0.6, "#aecfff").at(72, 563)}
      <path
        d="M157 542h16m-16 5h16m-15-5h3c10 0 10 10 0 10h-3l10 10"
        stroke="#aecfff"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {text(dm, projects[0].price.slice(1), 30, -0.6, "#aecfff").at(176, 563)}
      <circle cx="1099" cy="102" r="28" fill="url(#globe)" />
      <circle cx="1105" cy="514" r="41" fill="url(#chrome)" />
      <circle cx="654" cy="466" r="16" fill="url(#globe)" />
      <path fill={blue} d="M676 129q1 17 18 18-17 1-18 18-1-17-18-18 17-1 18-18" />
    </>
  );
}

function Daybreak() {
  return (
    <>
      <rect width="1200" height="630" fill={butter} />
      <g transform="translate(70 58)" color={coffee}>
        <Morning />
      </g>
      {text(playful, "Daybreak", 49, -1.8, coffee).at(136, 98)}
      {text(playful, "Good days", 101, -2.7, coffee).at(63, 299)}
      {text(playful, "start here.", 101, -2.7, red).at(63, 404)}
      {text(label, "COFFEE  /  BAKERY  /  BREW GUIDE", 19, 2, coffee).at(72, 559)}
      <g transform="translate(879 312)" fill="#ffbd43">
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} transform={"rotate(" + 20 * i + ")"} d="M0 0L-19 -239Q0 -241 19 -239Z" />
        ))}
      </g>
      <g transform="translate(0 597)">
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d="M0 0H17V17H0zM17 17h17v17H17z"
            fill={coffee}
            transform={"translate(" + i * 34 + " 0)"}
          />
        ))}
      </g>
      <svg x="549" y="34" width="640" height="562">
        <Cup />
      </svg>
    </>
  );
}

function Meridian() {
  return (
    <>
      <Spotlight green />
      <path
        d={mark}
        transform="translate(308 119) scale(1.5)"
        stroke={gold}
        strokeWidth="1.6"
        fill="none"
      />
      {text(classic, "MÉRIDIEN", 28, 7, gold).at(308, 182, true)}
      {text(classic, "Solstice", 156, -7, "#fff7e8").at(308, 369, true)}
      {text(label, "AUTOMATIC", 18, 7, gold).at(308, 430, true)}
      <path d="M226 503h68m28 0h68m-82-6 6 6-6 6-6-6z" stroke={gold} fill="none" />
      <g transform="translate(879 315)" fill="none" stroke={gold} strokeOpacity=".5">
        <circle r="351" />
        {Array.from({ length: 120 }, (_, i) => (
          <path
            key={i}
            d={i % 5 ? "M0 341l0.01 8" : "M0 330l0.01 19"}
            transform={"rotate(" + i * 3 + ")"}
          />
        ))}
      </g>
      <svg x="516" y="-105" width="720" height="840">
        {/* Omit the rotated reflection for the offline SVG renderer. */}
        <Watch secondaryReflection={false} />
      </svg>
    </>
  );
}

function Phase() {
  return (
    <>
      <rect width="1200" height="630" fill="#070816" />
      <svg x="380" width="900" height="630">
        <Spotlight />
        <Orbit />
        <linearGradient id="shadow">
          <stop stopColor="#070816" />
          <stop offset=".35" stopColor="#070816" stopOpacity="0" />
        </linearGradient>
        <rect width="100%" height="100%" fill="url(#shadow)" />
      </svg>
      <g transform="translate(865 315) rotate(-23)" fill="none" stroke="#acbaff" opacity=".38">
        <ellipse rx="331" ry="234" />
        <ellipse rx="349" ry="246" strokeDasharray="2 6" />
      </g>
      <g transform="translate(70 66) scale(1.1)" color="#a9aaff">
        <Mark />
      </g>
      {text(geometric, "Phase", 48, -3, "#fff").at(128, 99)}
      {text(geometric, "Sound in", 126, -9, "#fff").at(62, 313)}
      {text(geometric, "motion.", 126, -9, "#a9aaff").at(62, 423)}
      {text(label, "BROWSER SYNTHESIZER", 18, 3, "#c8c9ed").at(70, 555)}
      {Array.from({ length: 35 }, (_, i) => {
        const h = 3 + Math.abs(Math.sin(i * 0.55) * Math.sin(i * 0.18) * 35);
        return <rect key={i} x={386 + i * 5} y={549 - h / 2} width="2" height={h} rx="1" fill="#a9aaff" />;
      })}
    </>
  );
}

// Portrait companion for posting the portfolio as a single social image.
// It uses the same original art and the live starting price as the website.
function Showcase() {
  return (
    <>
      <defs>
        <radialGradient id="night" cx=".79" cy=".34" r=".5">
          <stop stopColor="#203f98" />
          <stop offset="1" stopColor="#080a11" />
        </radialGradient>
        <radialGradient id="green" cx=".68" cy=".5" r=".8">
          <stop stopColor="#295942" />
          <stop offset="1" stopColor="#061b16" />
        </radialGradient>
        <radialGradient id="sound" cx=".75" cy=".65" r=".72">
          <stop stopColor="#343679" />
          <stop offset="1" stopColor="#101025" />
        </radialGradient>
        <clipPath id="window">
          <rect width="1080" height="264" rx="32" />
        </clipPath>
      </defs>
      <rect width="1200" height="1500" fill="#080a11" />
      <rect width="1200" height="660" fill="url(#night)" />
      <g transform="scale(1 .8)">
        <Current id="flow" />
      </g>
      <g transform="translate(65 63) scale(1.14)" fill={blue}>
        <path d="M9 2h33l-7.5 7.6h-29zM2 38l27-26h11L21 30.4h18.5L36 38zM3 28.4 19.8 12h5L1 35.3z" />
      </g>
      {text(dm, "Zaheer.", 46, -2.6, ink).at(127, 102)}
      {text(dm, "Websites with", 101, -5.3, ink).at(62, 261)}
      {text(italic, "character.", 143, -4, "#bcd4ff").at(60, 388)}
      <path
        d="M73 423Q243 395 518 402Q358 402 181 427"
        stroke={blue}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M687 84q2 25 25 25-23 2-25 25-2-23-25-25 23-2 25-25" fill="#adc8ff" />
      <g transform="translate(60 496)" clipPath="url(#window)">
        <rect width="1080" height="264" fill={butter} />
        <g transform="translate(819 173)" fill="#ffba42">
          {Array.from({ length: 15 }, (_, i) => (
            <path d="M0 0L-31 -280H31Z" key={i} transform={"rotate(" + i * 24 + ")"} />
          ))}
        </g>
        <svg x="585" y="8" width="480" height="251">
          <Cup />
        </svg>
        <g color={coffee} transform="translate(55 79) scale(1.4)">
          <Morning />
        </g>
        {text(playful, "Daybreak", 78, -3, coffee).at(145, 135)}
        {text(label, "Build a café ticket.", 37, -1.15, coffee).at(60, 193)}
      </g>
      <g transform="translate(60 784)" clipPath="url(#window)">
        <rect width="1080" height="264" fill="url(#green)" />
        <g fill="none" stroke={gold} strokeOpacity=".5" transform="translate(820 132)">
          <circle r="245" />
          {Array.from({ length: 90 }, (_, i) => (
            <path key={i} d={i % 5 ? "M0 235v5" : "M0 224v16"} transform={"rotate(" + i * 4 + ")"} />
          ))}
        </g>
        <svg x="568" y="-152" width="504" height="588">
          <Watch secondaryReflection={false} />
        </svg>
        <path d={mark} transform="translate(95 102) scale(1.5)" stroke={gold} strokeWidth="2" fill="none" />
        {text(classic, "MÉRIDIEN", 77, 3, gold).at(152, 133)}
        {text(label, "Compare watch dials.", 37, -1.15, "#fff7df").at(60, 193)}
      </g>
      <g transform="translate(60 1072)" clipPath="url(#window)">
        <rect width="1080" height="264" fill="url(#sound)" />
        <svg x="484" y="-114" width="670" height="530">
          <Orbit />
        </svg>
        <g transform="translate(819 132) rotate(-18)" fill="none" stroke="#acbaff" opacity=".48">
          <ellipse rx="256" ry="142" />
          <ellipse rx="277" ry="158" strokeDasharray="2 5" />
        </g>
        <g transform="translate(60 76) scale(1.76)" color="#a9aaff">
          <Mark />
        </g>
        {text(geometric, "Phase", 89, -5, "white").at(150, 135)}
        {text(label, "Make a beat in your browser.", 37, -1.15, "#dbdeff").at(60, 193)}
      </g>
      {text(dm, "Sites from", 50, -2.1, ink).at(62, 1434)}
      <g transform="translate(317 1398) scale(1.75)">
        <path
          d="M0 0h16M0 5h16M1 0h3c10 0 10 10 0 10H1l10 10"
          stroke="#bcd4ff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      {text(dm, projects[0].price.slice(1), 51, -1.7, "#bcd4ff").at(353, 1434)}
      {text(label, "Message Mohd Zaheer Uddin on LinkedIn", 32, -0.96, ink).at(544, 1427)}
    </>
  );
}

function render(scene: React.ReactNode, height = 630) {
  const svg = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height={height}>
      {scene}
    </svg>,
  ).replace(/<text [^>]*>(MÉRIDIEN|Solstice|AUTOMATIQUE)<\/text>/g, (_, value: string) => {
    const engraving =
      value === "MÉRIDIEN"
        ? text(classic, value, 23, 3.4, gold).at(0, -74, true)
        : value === "Solstice"
          ? text(italic, value, 26, 1, gold).at(0, 83, true)
          : text(label, value, 9, 2.8, gold).at(0, 108, true);
    return renderToStaticMarkup(engraving);
  });
  return new Resvg(svg, { fitTo: { mode: "zoom", value: 2 }, font: { loadSystemFonts: false } }).render();
}

async function build() {
  await mkdir("public/social", { recursive: true });
  // Provide the two Canvas calls the shared renderer needs using an RGBA buffer.
  const size = 1200;
  const data = new Uint8ClampedArray(size * size * 4);
  const surface = { getContext: () => ({ createImageData: () => ({ data }), putImageData: () => {} }) };
  renderMetal(surface as unknown as OffscreenCanvas, size);
  const metal = sharp(Buffer.from(data.buffer), { raw: { width: size, height: size, channels: 4 } });
  const ribbon = sharp(Buffer.from(paintRibbon(size).buffer), {
    raw: { width: size, height: size, channels: 4 },
  });
  const scenes = { home: <Home />, daybreak: <Daybreak />, meridian: <Meridian />, phase: <Phase /> };
  for (const [name, scene] of Object.entries(scenes)) {
    console.log("Rendering", name);
    const { pixels, width, height } = render(scene);
    const preview = sharp(pixels, { raw: { width, height, channels: 4 } }).resize(1200, 630);
    if (name === "home" || name === "phase") {
      const home = name === "home";
      const input = await (home ? ribbon : metal)
        .clone()
        .resize(home ? 532 : 538)
        .png()
        .toBuffer();
      preview.composite([{ input, left: home ? 610 : 596, top: home ? 58 : 46 }]);
    }
    await preview.png().toFile(`public/social/${name}.png`);
  }
  const poster = render(<Showcase />, 1500);
  const layer = (art: typeof ribbon, pixels: number) => art.clone().resize(pixels).png().toBuffer();
  await sharp(poster.pixels, { raw: { width: poster.width, height: poster.height, channels: 4 } })
    .resize(1200, 1500)
    .composite([
      { input: await layer(ribbon, 454), left: 692, top: 16 },
      { input: await layer(metal, 280), left: 740, top: 1065 },
    ])
    .png()
    .toFile("public/social/zaheer-showcase.png");
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
