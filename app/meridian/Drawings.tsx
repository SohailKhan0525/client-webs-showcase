import styles from "./meridian.module.css";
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

export function Blueprint({ split }: { split: number }) {
  const edge = -136 + (272 * split) / 100;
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
      <defs>
        <clipPath id="meridian-section">
          <rect x="-137" y="-137" width={edge + 137} height="274" />
        </clipPath>
        <clipPath id="meridian-round">
          <circle r="136.5" />
        </clipPath>
      </defs>
      <g clipPath="url(#meridian-section)" stroke="none">
        <g clipPath="url(#meridian-round)">
          <use href="#meridian-object" transform="scale(.5) rotate(-23)" />
        </g>
      </g>
      <g transform={`translate(${edge} 0)`}>
        <path d="M0-145V145" stroke="#664716" strokeWidth="2.5" />
        <path d="M0-145V145" stroke="#ffe5b1" strokeWidth="1.1" />
        <circle r="14" fill="#143328" stroke="#f7d296" strokeWidth="1.5" />
        <path d="M-3-3l-4 3 4 3M3-3l4 3-4 3" stroke="#ffe5b1" strokeWidth="1.5" />
      </g>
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
      <g className={name === "large" ? styles.driver : styles.follower}>
        <polygon
          points={tooth}
          stroke="#140d04"
          fill="#522d17"
          transform="translate(2 3)"
          strokeWidth="2.5"
        />
        <polygon points={tooth} fill="url(#miGold)" stroke="#fce0a2" strokeWidth=".65" />
        <circle r={r - 8} stroke="#3a2316" strokeWidth="1.4" />
        <circle r={r - 13} stroke="#fce0a2" fill="#0f1814" />
        <circle r={r - 17} stroke="#79512b" strokeWidth="6" />
        <circle r={r - 18} stroke="url(#miRim)" strokeWidth="6" />
        <circle r={r - 22} stroke="#cf9759" strokeWidth=".85" />
        <circle r={r - 26} stroke="#c8ab72" strokeOpacity=".4" strokeWidth=".5" strokeDasharray="1 5" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`rotate(${60 * i})`}>
            <path
              d={`M-16-20Q-6-26-8 -${r - 37}Q-8-${r - 45}-15 -${r - 16}H15Q8-${r - 45} 8 -${r - 37}Q6-26 16-20Z`}
              stroke="#241910"
              strokeWidth=".9"
              fill="url(#miRim)"
            />
            <path d={`M-7-26V -${r - 21}`} stroke="#ffefbc" />
            <circle cy={-r + 11} r="3.5" fill="#462c1b" stroke="#ffefbc" />
            <circle cy={-r + 11} r="2" fill="#dca360" stroke="none" />
          </g>
        ))}
        <circle r="27" stroke="#2f1f0e" fill="url(#miGold)" />
        <circle r="22" stroke="#fff0bd" fill="#6e461e" />
        <circle r="20" stroke="#1c160f" fill="url(#miRim)" />
        <circle r="14" fill="#391520" stroke="#804d37" />
        <circle r="11" stroke="#ffd1a6" fill="url(#miJewel)" />
        <circle r="5" fill="url(#miGold)" stroke="#170e06" />
        <path d="M-3 0H3" stroke="#452919" transform="rotate(33)" />
        <g transform={`translate(0 ${28 - r})`}>
          <circle r="6" fill="#4c301c" stroke="#ffd798" />
          <circle r="4.5" fill="url(#miJewel)" stroke="none" />
          <path d="M-3 10L0 14L3 10" stroke="#291a0a" fill="#ffebb7" />
        </g>
      </g>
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
      <defs>
        <linearGradient id="miGold" x1="0" y1="0" x2="1" y2="1">
          {["#8e552a", "#fbe4a8", "#a66930", "#eed097", "#fff2c5", "#98632f", "#eab066"].map((c, i) => (
            <stop key={i} offset={i / 6} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id="miRim">
          {["#a26429", "#fff0ba", "#ac8044", "#e4bc72", "#fde4a2", "#724621"].map((c, i) => (
            <stop key={i} offset={i / 5} stopColor={c} />
          ))}
        </linearGradient>
        <radialGradient id="miJewel" cx=".3" cy=".3">
          <stop stopColor="#ffd4c2" />
          <stop offset=".27" stopColor="#fd6281" />
          <stop offset="1" stopColor="#81092f" />
        </radialGradient>
      </defs>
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

export const skinTones = [
  { name: "Light", shades: ["#ae836b", "#f1c8af", "#ffdfcd", "#e8b9a4", "#ad776a"] },
  { name: "Sand", shades: ["#9b775f", "#e5c4a3", "#f8debf", "#d2aa8b", "#98745f"] },
  { name: "Honey", shades: ["#76482e", "#b77b52", "#d1966d", "#a56a41", "#7f4933"] },
  { name: "Umber", shades: ["#4c271e", "#7e4938", "#9d6250", "#6b3825", "#46261d"] },
  { name: "Deep", shades: ["#271819", "#492c25", "#734534", "#4d2b20", "#2a1716"] },
];

export function Wrist({ width, tone }: { width: number; tone: number }) {
  const radius = (38 / width) * 152;
  return (
    <svg
      data-illustration="meridian-fit"
      role="img"
      aria-label={`38 mm watch on a ${width} mm wide wrist`}
      viewBox="-225 -174 450 348"
      fill="none"
    >
      <defs>
        <linearGradient id="miWrist" x1="0" y1="0" x2="0" y2="1">
          {skinTones[tone].shades.map((tone, i) => (
            <stop key={i} offset={i / 4} stopColor={tone} />
          ))}
        </linearGradient>
      </defs>
      <path fill="url(#miWrist)" d="M-225-165Q0-137 225-165V165Q0 137-225 165Z" />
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
      <g data-measure="" stroke={tone < 2 ? "#765d3a" : "#fff0c8"}>
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={`M-207 ${i * 10 - 150} h ${i % 5 ? 5 : 14}`} />
        ))}
      </g>
    </svg>
  );
}

/** The outer scales use the dial's 60 divisions with three marks per division. */
export function Ephemeris() {
  return (
    <svg
      data-illustration="meridian-orbit"
      data-ecliptic=""
      viewBox="-440 -440 880 880"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <circle r="310" strokeOpacity=".22" strokeDasharray="2 6" />
      <circle r="350" strokeOpacity=".48" strokeWidth=".8" />
      <circle r="355" strokeOpacity=".32" strokeWidth=".6" />
      <circle r="390" strokeOpacity=".28" strokeWidth=".6" />
      <circle r="427" strokeOpacity=".19" strokeWidth=".7" />
      <g transform="rotate(23)">
        {Array.from({ length: 12 }, (_, hour) => (
          <g key={hour} transform={`rotate(${hour * 30})`}>
            {Array.from({ length: 15 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 2})`}
                strokeOpacity={i % 3 === 0 ? ".76" : ".45"}
                strokeWidth={i === 0 ? 1.4 : 0.9}
                d={i === 0 ? "M0-376V-355" : i % 3 === 0 ? "M0-366V-355" : "M0-361V-355"}
              />
            ))}
            <path d="M0-311V-350" strokeOpacity=".42" strokeWidth=".7" />
            {hour % 3 === 0 ? (
              <path
                d="M0-369C-2-386-4-388-16-390C-4-392-2-394 0-411C2-394 4-392 16-390C4-388 2-386 0-369"
                fill="currentColor"
                stroke="none"
              />
            ) : (
              <circle r="3" cy="-390" fill="currentColor" stroke="none" />
            )}
          </g>
        ))}
      </g>
      <ellipse rx="482" ry="287" transform="rotate(-32)" strokeOpacity=".29" strokeWidth=".9" />
      <ellipse rx="490" ry="300" transform="rotate(-32)" strokeOpacity=".21" strokeWidth=".6" />
    </svg>
  );
}

export function ProfileSketch({ imperial }: { imperial: boolean }) {
  return (
    <svg
      viewBox="0 0 356 88"
      role="img"
      aria-label={`Side elevation showing a ${imperial ? "0.35 in" : "9 mm"} tall domed case`}
      data-illustration="meridian-profile"
      stroke="currentColor"
      fill="none"
      strokeWidth=".9"
    >
      <g opacity=".5" strokeDasharray="4 3" strokeWidth=".6">
        <path d="M4 46h299M143 14v64M12 21h302M12 70h302" />
      </g>
      <path
        data-outline=""
        pathLength="1"
        d="M34 35Q58 21 106 21H180Q226 21 252 35Z M32 35h222v4H32zM27 39H259v5H27zM29 44h228v10H29zM29 54Q10 55 9 65Q30 61 46 61H241Q263 61 278 65Q278 55 257 54Z M50 61L64 70H222L235 61M38 48H248"
      />
      <path d="M29 45L13 48L9 65M257 45L273 48L278 65M59 66H227M283 21v49M278 21h10m-10 49h10" />
      <circle cx="143" cy="46" r="19" fill="var(--paper)" strokeWidth="2" />
      <circle cx="143" cy="46" r="16" />
      <path transform="translate(143 46) scale(.5)" d={mark} strokeWidth="2.5" />
      <text x="292" y="50" fontSize="12" letterSpacing="1" fill="currentColor" stroke="none">
        {imperial ? "0.35 IN" : "9 MM"}
      </text>
    </svg>
  );
}

// The hands share the entrance timeline and originate at the same centre as the gold indices.
// Keep the glow separate so the loupe and fit guide can still reference the daylight drawing.
export function Lume() {
  return (
    <svg className={styles.lume} viewBox="-360 -420 720 840" aria-hidden="true" fill="none">
      <g transform="rotate(23)" stroke="#a5fff7" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, n) => (
          <path
            d={n === 0 ? "M-8-197v38M8-197v38" : "M0-197v38"}
            strokeWidth="5"
            key={n}
            transform={`rotate(${n * 30})`}
          />
        ))}
        <g data-hour="">
          <path d="M0 -109V-18" strokeWidth="7" transform="rotate(-56)" />
        </g>
        <g data-minute="">
          <path d="M0 -159V-18" strokeWidth="5" transform="rotate(48)" />
        </g>
        <circle r="4" fill="#d4fcff" />
      </g>
    </svg>
  );
}

export function Eclipse() {
  return (
    <>
      <span className={styles.sky} aria-hidden="true" />
      <span
        className={styles.eclipse}
        data-eclipse=""
        data-illustration="meridian-eclipse"
        aria-hidden="true"
      />
      <span data-light="" className={styles.dust} aria-hidden="true" />
      <Ephemeris />
    </>
  );
}
