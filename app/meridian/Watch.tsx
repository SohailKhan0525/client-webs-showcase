import { useId } from "react";

export const finishes = [
  {
    id: "forest",
    label: "Forêt",
    name: "Forest green",
    ref: "01",
    base: "#084235",
    light: "#5bbf99",
    low: "#00120f",
    glow: "#316653",
    deep: "#061c17",
  },
  {
    id: "ocean",
    label: "Minuit",
    name: "Midnight blue",
    ref: "02",
    base: "#112f58",
    light: "#6fbaef",
    low: "#010c1d",
    glow: "#345574",
    deep: "#061425",
  },
  {
    id: "wine",
    label: "Bordeaux",
    name: "Oxblood red",
    ref: "03",
    base: "#652031",
    light: "#e18d7a",
    low: "#1d0209",
    glow: "#853e4b",
    deep: "#270c14",
  },
] as const;

export const mark = "M-21 11h5l5-23L0 6l11-18 5 23h5M-12 11h-8M12 11h8M-14-12h6L0 1l8-13h6M0 6v7";
const step = (n: number) => Array.from({ length: n }, (_, i) => i);
const sheen = [
  "#190e06",
  "#ab7643",
  "#ffe5ab",
  "#fffce2",
  "#ffc881",
  "#8f582b",
  "#341b0a",
  "#f8c784",
  "#fff3c2",
  "#a66528",
  "#ffdd9d",
  "#fffbe2",
  "#634429",
];
const foil = [
  "#201208",
  "#f3bf7d",
  "#fff9d6",
  "#f2b361",
  "#78502f",
  "#1f0f04",
  "#8b5529",
  "#fff1b6",
  "#fffce8",
];
const bevel = [
  "#301507",
  "#d8a161",
  "#fffde6",
  "#915629",
  "#301507",
  "#8a5224",
  "#fbdba0",
  "#fffdea",
  "#9c6535",
];
const brush = [
  "#603618",
  "#ffdf9e",
  "#e3b06b",
  "#ffda93",
  "#cc914e",
  "#ae7136",
  "#eab777",
  "#fed397",
  "#875222",
];
const steel = ["#210f02", "#ffefb7", "#edb574", "#87562a", "#fee1af", "#fff2cd", "#523314"];

/** One coordinate system and instance-specific paint IDs let the watch live on multiple pages. */
export default function Watch({
  finish = 0,
  angle = 23,
  secondaryReflection = true,
  objectId,
  className,
}: {
  finish?: number;
  angle?: number;
  secondaryReflection?: boolean;
  objectId?: string;
  className?: string;
} = {}) {
  const id = "mt" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const color = finishes[finish] ?? finishes[0];
  const paint = (name: string) => `url(#${id}${name})`;
  const ref = (name: string) => "#" + id + name;
  const linear = (name: string, colors: string[], degrees = 0) => (
    <linearGradient id={id + name} gradientTransform={`rotate(${degrees} .5 .5)`}>
      {colors.map((tone, i) => (
        <stop key={i} offset={i / (colors.length - 1)} stopColor={tone} />
      ))}
    </linearGradient>
  );
  const facet = paint("facet");
  const metal = paint("metal");
  const satin = paint("satin");
  const rim = paint("rim");
  const shine = paint("shine");
  const bands = [1, 0.95, 0.9, 0.87, 0.85, 0.84, 0.84];
  return (
    <svg
      viewBox="-360 -420 720 840"
      width="100%"
      height="100%"
      fill="none"
      className={className}
      role="img"
      aria-label={`Solstice watch, ${color.name.toLowerCase()} sunburst dial, gold case and tapered link bracelet`}
      data-illustration="meridian-solstice"
    >
      <defs>
        {linear("metal", sheen, 34)}
        {linear("rim", foil, -24)}
        {linear("side", bevel, 0)}
        {linear("shine", steel, 63)}
        {linear("satin", brush, 0)}
        {linear("link", [
          "#45220d",
          "#d7a062",
          "#ffdc96",
          "#ffe5b0",
          "#cb8949",
          "#9b5f30",
          "#ffdfac",
          "#f8c680",
          "#532a11",
        ])}
        {linear("facet", ["#371907", "#ffedad", "#855323", "#f3bf71", "#ffecb1"], 8)}
        {linear("linkside", ["#ffcf84", "#5e391c", "#1d0e04", "#bf8243", "#ffdea0"], 90)}
        {linear(
          "black",
          ["#050302", "#975723", "#261203", "#100702", "#916442", "#271704", "#ffdfac", "#130b04"],
          145,
        )}
        {linear("index", ["#fffae3", "#ffe5a9", "#966835", "#f6bf69", "#fffdd8"], 70)}
        {linear(
          "stem",
          ["#371c0b", "#fddaa0", "#a86c36", "#391d0b", "#ffcb7b", "#fff5bf", "#a3642e", "#251003"],
          90,
        )}
        <linearGradient id={id + "shade"} x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#120a02" stopOpacity=".7" />
          <stop offset=".17" stopColor="#fff4c8" stopOpacity=".16" />
          <stop offset=".38" stopColor="#1a0c00" stopOpacity=".66" />
          <stop offset=".57" stopColor="#ffdeb2" stopOpacity=".13" />
          <stop offset="1" stopColor="#170901" stopOpacity=".86" />
        </linearGradient>
        <radialGradient id={id + "darken"}>
          <stop offset=".3" stopColor={color.low} stopOpacity="0" />
          <stop offset=".78" stopColor={color.low} stopOpacity=".17" />
          <stop offset=".955" stopColor={color.low} stopOpacity=".7" />
          <stop offset="1" stopColor="#000" stopOpacity=".87" />
        </radialGradient>
        <radialGradient
          id={id + "sun"}
          gradientTransform="rotate(19 .5 .5) translate(0 .34) scale(1.1 .32)"
        >
          <stop stopColor={color.light} stopOpacity=".8" />
          <stop offset=".63" stopColor={color.light} stopOpacity=".25" />
          <stop offset="1" stopColor={color.light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "glass"} x1="0" x2=".53" y1=".2" y2="1">
          <stop stopColor="#fffcde" stopOpacity=".28" />
          <stop offset=".39" stopColor="#fff" stopOpacity="0" />
          <stop offset=".78" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffedc7" stopOpacity=".07" />
        </linearGradient>
        {objectId && (
          <radialGradient id={id + "glint"}>
            <stop stopColor="#fffff1" />
            <stop offset=".13" stopColor="#fff7d1" stopOpacity=".87" />
            <stop offset=".44" stopColor="#ffdd8b" stopOpacity=".24" />
            <stop offset="1" stopColor="#f7ae50" stopOpacity="0" />
          </radialGradient>
        )}
        <clipPath id={id + "crystal"}>
          <circle r="233" />
        </clipPath>
        <linearGradient id={id + "sweep"} x1="0" y1=".25" x2="1" y2=".75">
          <stop stopColor="#fff8cd" stopOpacity="0" />
          <stop offset=".28" stopColor="#fff8cd" stopOpacity=".05" />
          <stop offset=".56" stopColor="#fff8cd" stopOpacity=".41" />
          <stop offset=".72" stopColor="#fffeed" stopOpacity=".08" />
          <stop offset="1" stopColor="#fffeed" stopOpacity="0" />
        </linearGradient>
        <pattern id={id + "grain"} width="5" height="6" patternUnits="userSpaceOnUse">
          <path d="M.3 0v6m2.3-6v6m1.1-6v6" stroke="#371503" strokeOpacity=".22" strokeWidth=".65" />
          <path d="M1.1 0v6M4.3 0v6" stroke="#fff6dc" strokeOpacity=".26" strokeWidth=".5" />
        </pattern>
        <g id={id + "plate"}>
          <rect x="-153" width="306" height="58" rx="6" fill="#130a06" />
          <rect x="-152" width="304" height="54" rx="6" fill={paint("linkside")} />
          <rect x="-151" y="1.2" width="302" height="48" rx="5" fill={paint("side")} />
          <rect x="-145" y="2" width="290" height="47" rx="3" fill={paint("link")} />
          <rect x="-145" y="2" width="290" height="47" rx="3" fill={paint("grain")} />
          <path d="M-148 3h296M-149 47.5h298" stroke="#ffe9b7" strokeWidth="1.5" />
          <path d="M-146 5.5v39M146 5.5v39" stroke="#fff9cd" />
          <rect
            x="-75"
            y="-26"
            width="150"
            height="54"
            rx="6"
            fill="#221206"
            stroke="#341a08"
            strokeWidth="2"
          />
          <rect x="-74" y="-26" width="148" height="51" rx="5" fill={paint("linkside")} />
          <rect x="-73" y="-25" width="146" height="45" rx="5" fill={paint("side")} />
          <rect x="-66" y="-24" width="132" height="42" rx="4" fill={rim} />
          <path d="M-69-24H69M-68 18H68" stroke="#fff1c4" />
          <path d="M-75 29H75V35H-75z" fill="#130800" opacity=".45" />
        </g>
        <g id={id + "band"}>
          {bands.map((scale, i) => (
            <use key={i} href={ref("plate")} transform={`translate(0 ${265 + i * 54}) scale(${scale} 1)`} />
          ))}
          <path d="M-153 265H153L128 498V644H-128V498Z" fill={paint("shade")} />
        </g>
        <g id={id + "lug"}>
          <path
            d="M-220-154Q-176-221-163-285Q-161-290-154-290H154Q161-290 163-285Q176-221 220-154Z"
            fill={metal}
            stroke={paint("black")}
            strokeWidth="4"
          />
          <path
            d="M-211-158Q-170-215-154-285H154Q170-215 211-158Z"
            fill={satin}
            stroke={metal}
            strokeWidth="2"
          />
          <path d="M-211-158Q-170-215-154-285H154Q170-215 211-158Z" fill={paint("grain")} />
          <path d="M-154-285H154" stroke="#fff4d6" strokeWidth="2" />
          <path d="M-80-290V-215H80V-290Z" fill="#170b02" />
          <rect x="-76" y="-291" width="152" height="72" rx="6" fill={paint("side")} />
          <rect x="-69" y="-288" width="138" height="68" rx="3" fill={rim} />
          <path d="M-73-288H73" stroke="#fff1c4" strokeWidth="2.2" />
        </g>
        <g id={id + "indexFace"}>
          <path d="M-6-204H6L3.5-151H-3.5Z" stroke="#070500" strokeWidth="2.5" transform="translate(1 2)" />
          <path d="M-6-204H6L3.5-151H-3.5Z" fill={paint("index")} stroke="#cca570" strokeWidth=".6" />
          <path d="M0-202L5.5-204 3-151 0-154Z" fill="#684321" />
          <path d="M-6-204H6L0-201Z" fill="#ffffd6" />
          <path d="M0-154L3.5-151H-3.5Z" fill="#ffe9c3" />
          <path d="M0-202V-154" stroke="#ffebbb" strokeWidth=".8" />
        </g>
        <g id={id + "rays"}>
          {step(15).map((i) => (
            <path
              key={i}
              d="M0 0l-1-229h2Z"
              transform={`rotate(${(i * 2) / 3})`}
              fill={i % 2 ? "#dbfff6" : "#001007"}
              opacity={i % 3 ? ".1" : ".17"}
            />
          ))}
        </g>
        <g id={id + "track"}>
          {step(5).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 6})`}
              d={i ? "M0-225v7" : "M0-225v13"}
              stroke="#f3d294"
              strokeWidth={i ? 1.2 : 2.2}
            />
          ))}
        </g>
        <g id={id + "hand"}>
          <path
            d="M0-186L9-28 6 7H-6L-9-28Z"
            fill={paint("index")}
            stroke="#46280f"
            strokeWidth="2"
            transform="translate(.7 3)"
          />
          <path d="M0-186L9-28 6 7H-6L-9-28Z" fill={shine} stroke="#ffe8bd" strokeWidth="1" />
          <path d="M0-183L8.5-28 5 7H0Z" fill={facet} />
          <path d="M0-183L0 0" stroke="#fff5be" strokeWidth=".9" />
        </g>
      </defs>
      <g id={objectId} fill="none" transform={`rotate(${angle})`}>
        <use href={ref("band")} />
        <use href={ref("band")} transform="rotate(180)" />
        <use href={ref("lug")} />
        <use href={ref("lug")} transform="rotate(180)" />
        <g>
          <rect
            x="252"
            y="-24"
            width="49"
            height="49"
            rx="6"
            fill={paint("stem")}
            stroke={metal}
            strokeWidth="1.5"
          />
          <rect
            x="279"
            y="-33"
            width="20"
            height="66"
            rx="4"
            fill={paint("stem")}
            stroke={metal}
            strokeWidth="2"
          />
          {step(13).map((i) => (
            <path key={i} d={`M279 ${5 * i - 30}h20`} stroke="#231202" strokeWidth="1.3" />
          ))}
          <path d="M284-32v64m9-64v64" stroke="#fff9d1" strokeOpacity=".55" />
        </g>
        <circle r="273" cy="6" fill={paint("black")} />
        <circle r="271" cy="3" fill={metal} stroke={shine} strokeWidth="3" />
        <circle r="268" fill={paint("black")} stroke={metal} strokeWidth="2" />
        <circle r="264.5" fill={shine} stroke={rim} strokeWidth="2.7" />
        <circle r="260" fill={metal} stroke="#48230a" strokeWidth="1.2" />
        <circle r="257" fill="none" stroke={rim} strokeWidth="1.3" />
        <circle r="252" stroke="#492505" strokeWidth="8" strokeDasharray="1.6 3.9" opacity=".58" />
        <circle
          r="252"
          stroke="#fff7c2"
          strokeWidth="8"
          strokeDasharray="1.5 4"
          strokeDashoffset="-1.7"
          opacity=".66"
        />
        <circle r="245" fill={rim} stroke={shine} strokeWidth="2" />
        <circle r="240" fill={paint("black")} stroke={metal} strokeWidth="2.6" />
        <circle r="235" fill={metal} stroke="#301903" strokeWidth="1.8" />
        <circle data-base="" r="231" fill={color.base} stroke={rim} strokeWidth="3" />
        <circle data-sun="" r="231" fill={paint("sun")} />
        {secondaryReflection && (
          <circle r="231" fill={paint("sun")} transform="rotate(-55)" opacity=".27" />
        )}
        {step(36).map((i) => (
          <use key={i} href={ref("rays")} transform={`rotate(${i * 10})`} />
        ))}
        <circle r="231" fill={paint("darken")} />
        <circle r="225" stroke="#bca470" strokeWidth=".7" />
        <circle r="210" stroke="#cfb78c" strokeOpacity=".5" strokeWidth=".7" />
        {step(12).map((i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <use href={ref("track")} />
            {i === 0 ? (
              <>
                <use href={ref("indexFace")} x={-8} />
                <use href={ref("indexFace")} x={8} />
              </>
            ) : (
              <use href={ref("indexFace")} />
            )}
          </g>
        ))}
        <g fill="#f4dcac" fontFamily="Georgia, 'Times New Roman', serif" textAnchor="middle">
          <path transform="translate(0 -115)" d={mark} stroke="#f8da9a" fill="none" strokeWidth="2" />
          <text y="-74" fontSize="21" letterSpacing="3.4">
            MÉRIDIEN
          </text>
          <text y="83" fontStyle="italic" fontSize="23" letterSpacing=".5">
            Solstice
          </text>
          <text y="108" fontSize="9" letterSpacing="2.8" fontFamily="Arial,sans-serif">
            AUTOMATIQUE
          </text>
        </g>
        <g data-hour="">
          <use href={ref("hand")} transform="rotate(-56) scale(1.3 .7)" />
        </g>
        <g data-minute="">
          <use href={ref("hand")} transform="rotate(48)" />
        </g>
        <g data-second="">
          <g transform="rotate(218)">
            <path d="M0-214V66" stroke="#ffdf9f" strokeWidth="1.55" />
            <path d="M-1 26H1L3 74H-3Z" fill={metal} />
            <circle r="5" cy="-179" stroke="#ffd995" fill={color.base} strokeWidth="1.3" />
          </g>
        </g>
        <circle r="12" fill={metal} stroke="#321609" strokeWidth="1" />
        <circle r="8.5" fill={shine} stroke="#fff0c4" strokeWidth="1.4" />
        <circle r="4" fill="#29180c" stroke="#ffdfa4" strokeWidth="1" />
        <circle r="232" fill={paint("glass")} />
        <path
          d="M-227 -16 A228 228 0 0 1 -49 -222"
          stroke="#fffadd"
          strokeOpacity=".64"
          strokeWidth="1.2"
        />
        <path d="M224 39 A228 228 0 0 1 81 213" stroke="#ffebba" strokeOpacity=".35" strokeWidth="1.5" />
        {objectId && (
          <g clipPath={paint("crystal")}>
            <g data-reflection="" opacity="0">
              <path d="M-8-246H217L-52 246H-277Z" fill={paint("sweep")} />
              <path d="M236-246H250L-19 246H-33Z" fill="#fffcef" opacity=".08" />
            </g>
          </g>
        )}
      </g>
      {objectId && (
        <g data-glint="" opacity="0">
          <g transform="translate(0 -264)">
            <circle r="61" fill={paint("glint")} />
            <ellipse rx="116" ry="3.4" fill={paint("glint")} />
            <ellipse rx="1.8" ry="45" fill={paint("glint")} />
            <path d="M0 -13 Q1 -1 20 0 Q1 1 0 13 Q-1 1 -20 0 Q-1 -1 0 -13" fill="#fffffa" />
          </g>
        </g>
      )}
    </svg>
  );
}
