import { mark } from "./Watch";

/** Counter-rotate the original so other views can inspect it straight on. */
export function Detail({
  crop,
  label,
  angle = -23,
  fit = "slice",
}: {
  crop: string;
  label: string;
  angle?: number;
  fit?: "meet" | "slice";
}) {
  return (
    <svg
      data-illustration="meridian-detail"
      viewBox={crop}
      role="img"
      aria-label={label}
      width="100%"
      height="100%"
      preserveAspectRatio={`xMidYMid ${fit}`}
    >
      <use href="#meridian-object" transform={`rotate(${angle})`} />
    </svg>
  );
}

export function Blueprint() {
  return (
    <svg
      data-illustration="meridian-blueprint"
      role="img"
      aria-label="Case diagram with 38 mm diameter and 42 mm lug span"
      viewBox="-210 -188 420 376"
      fill="none"
      stroke="currentColor"
      strokeWidth=".9"
    >
      <g opacity=".45" strokeWidth=".6">
        <circle r="148" strokeDasharray="3 5" />
        <path
          d="M-136 -155V158M136 -155V158M-159 -150H160M-159 150H160M-181 0H174M0-161V163"
          strokeDasharray="6 3"
        />
      </g>
      {[0, 180].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-110 -80Q-85-125-80-150H80Q85-125 110-80M-100-92Q-81-128-75-146H75Q81-128 100-92M-40-130v-19h80v19" />
        </g>
      ))}
      <circle r="136" />
      <circle r="133" strokeWidth=".5" />
      <circle r="121" />
      <circle r="116" strokeWidth=".5" />
      <path d="M136-10h3v-5h10v30h-10v-5h-3M136-7h13M136 0h13m-13 7h13" />
      <path d={mark} strokeWidth="1.8" transform="translate(0 -55) scale(.6)" />
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d={i % 5 ? "M0-110v3" : "M0-111v17"}
          transform={`rotate(${i * 6})`}
          strokeWidth={i % 5 ? ".8" : "2"}
        />
      ))}
      <path d="M4 3L-53 -36L-4-4M3 4L69-61L-4-4M-58 77L16-21" />
      <circle r="4" />
      <g data-draft="">
        <path pathLength="1" d="M-136 159H136M160-150V150M-136 155v8m272-8v8M156-150h8m-8 300h8" />
        <path pathLength="1" d="M-170 -150H-136M-170 150H-136M-153 -150V150" opacity=".45" />
      </g>
      <g fill="currentColor" stroke="none" textAnchor="middle" fontSize="12" letterSpacing="1.2">
        <text y="179">38 MM</text>
        <text transform="translate(182 0) rotate(90)">42 MM</text>
      </g>
    </svg>
  );
}

function Gear({ teeth, r, name }: { teeth: number; r: number; name: string }) {
  const point = (radius: number, pitch: number) => {
    const theta = (pitch / teeth) * 2 * Math.PI;
    return [radius * Math.cos(theta), radius * Math.sin(theta)].map((x) => x.toFixed(2)).join(",");
  };
  const tooth = Array.from({ length: teeth }, (_, i) => [
    point(r - 5, i - 0.32),
    point(r + 5, i - 0.17),
    point(r + 5, i + 0.17),
    point(r - 5, i + 0.32),
  ])
    .flat()
    .join(" ");
  return (
    <g data-gear={name}>
      <polygon points={tooth} strokeWidth="1.7" />
      <circle r={r - 11} />
      <circle r={r - 16} strokeWidth=".5" />
      <circle r="26" />
      <circle r="20" strokeWidth="2" />
      <circle r="7" />
      <path d="M-5 0H5" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`rotate(${60 * i})`}>
          <path d={`M-5-26L-4 -${r - 16}M5-26L4 -${r - 16}`} />
          <circle r="2" cx="0" cy={-r + 31} />
        </g>
      ))}
    </g>
  );
}

export function Gears() {
  return (
    <svg
      data-illustration="meridian-gears"
      role="img"
      aria-label="Conceptual gear pair, 48 teeth on the driving wheel and 32 on the faster wheel"
      viewBox="-182 -180 444 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <g strokeWidth=".7">
        <circle r="156" strokeDasharray="1 4" />
        <circle r="164" strokeDasharray="1 8" />
        <path d="M-176 0H253 M0-174V174M150-170V72M-20-100H246" strokeDasharray="2 2" />
      </g>
      <g transform="translate(-28 24) rotate(-30)">
        <Gear teeth={48} r={120} name="large" />
        <g transform="translate(200) rotate(5.625)">
          <Gear teeth={32} r={80} name="small" />
        </g>
      </g>
    </svg>
  );
}

export function Wrist({ width }: { width: number }) {
  const radius = (38 / width) * 152;
  return (
    <svg
      data-illustration="meridian-fit"
      role="img"
      aria-label={`38 mm watch on a ${width} mm wide wrist`}
      viewBox="-225 -174 450 348"
      fill="none"
    >
      <path fill="#d6cab5" d="M-225-165Q0-137 225-165V165Q0 137-225 165Z" />
      <path stroke="#ad9570" d="M-225-165Q0-137 225-165M-225 165Q0 137 225 165" />
      <svg
        viewBox={`-360 ${(-150 * 272) / radius} 720 ${(300 * 272) / radius}`}
        x={(-radius * 360) / 272}
        y="-150"
        width={(radius * 720) / 272}
        height="300"
        preserveAspectRatio="xMidYMid slice"
      >
        <use href="#meridian-object" transform="rotate(-23)" />
      </svg>
      <g data-measure="" stroke="#765d3a">
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={`M-207 ${i * 10 - 150} h ${i % 5 ? 5 : 14}`} />
        ))}
      </g>
    </svg>
  );
}
