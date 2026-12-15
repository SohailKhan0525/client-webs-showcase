const ink = "#301c16";
const cream = "#fff9df";
const red = "#f44b2c";
const yellow = "#ffdc65";
const pale = "#f8c680";
const orange = "#f79a41";
const brown = "#93472c";
const line = { stroke: ink, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export function Morning() {
  return (
    <svg
      width="54"
      height="42"
      viewBox="0 0 74 56"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      aria-hidden="true"
      data-illustration=""
    >
      <path d="M5 44H69M19 53H55M14 43A23 23 0 0 1 60 43Z" fill={red} />
      <path d="M4 29L9 32M17 14L21 20M37 5V13M57 14L53 20M70 29L65 32M29 33V35M45 33V35" />
    </svg>
  );
}

export function Sunny() {
  return (
    <svg
      viewBox="0 0 120 120"
      width="100%"
      {...line}
      strokeWidth="3.5"
      fill={yellow}
      aria-hidden="true"
      data-illustration="daybreak-ticket"
    >
      <path d="M60 2L70 17L87 8V27L107 26L98 45L118 52L103 64L116 77L97 81L100 100L81 97L76 116L61 104L47 117L40 98L21 103L24 83L5 80L17 65L2 53L20 46L11 28L31 29L32 9L50 18Z" />
      <circle cx="60" cy="61" r="34" fill={cream} />
      <g fill={ink}>
        <ellipse cx="49" cy="53" rx="2" ry="7" />
        <ellipse cx="71" cy="53" rx="2" ry="7" />
      </g>
      <path d="M39 65C50 87 71 87 82 65M34 68L42 62M78 62L86 68" fill="none" />
    </svg>
  );
}

function Shimmer({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <path
      d="M0 -32Q4 -6 20 0Q3 4 0 32Q-5 5 -20 0Q-3 -6 0 -32Z"
      transform={`translate(${x} ${y}) scale(${size})`}
      fill={cream}
    />
  );
}

export function Soda() {
  return (
    <svg
      viewBox="0 0 440 390"
      width="100%"
      role="img"
      aria-label="Cold espresso over orange soda, with ice and a wheel of orange."
      data-illustration="daybreak-soda"
      {...line}
      strokeWidth="5"
      fill={cream}
    >
      <ellipse cx="224" cy="361" rx="105" ry="10" fill={ink} />
      <Shimmer x={100} y={79} size={0.8} />
      <Shimmer x={332} y={257} />
      <Shimmer x={369} y={224} size={0.5} />
      <path
        d="M64 223L87 229M68 249L86 246M81 270L94 262M360 69L371 53M373 88L396 81M351 48L357 33"
        strokeWidth="6"
      />
      <g transform="rotate(-7,215,220)">
        <path d="M124 118H302L280 332C275 363 157 363 151 333Z" />
        <g data-soda="">
          <path d="M144 221L158 327C160 346 268 347 272 327L283 221Z" fill={orange} />
          <path
            d="M151 263Q165 236 186 272T232 266T277 258L271 326Q218 352 159 327Z"
            stroke="none"
            fill={yellow}
          />
          <g data-fizz="" fill={cream} stroke="none">
            <circle cx="204" cy="246" r="7" />
            <circle cx="173" cy="313" r="7" />
            <circle cx="223" cy="309" r="4" />
            <circle cx="256" cy="254" r="9" />
            <circle cx="215" cy="290" r="6" />
            <circle cx="268" cy="310" r="3" />
          </g>
          <path
            d="M179 267L202 249L228 266L203 286Z M220 315L232 287L263 300L247 327Z"
            fill={cream}
            strokeWidth="3.5"
          />
        </g>
        <g data-soda="">
          <path d="M133 131L144 220C178 239 203 198 220 225S253 206 283 221L294 129Z" fill={brown} />
          <path
            d="M138 169C168 191 185 148 211 177S257 160 289 172L293 118H134Z"
            fill={ink}
            stroke="none"
          />
          <path d="M181 322L149 41L92 29L96 13L166 28L197 318Z" fill={red} />
          <path d="M189 314L185 288M172 157L164 90M158 57L155 37L135 33" stroke={cream} strokeWidth="4" />
        </g>
        <ellipse cx="213" cy="118" rx="89" ry="20" fill={ink} />
        <path d="M124 117C124 155 302 155 302 117" stroke={cream} fill="none" strokeWidth="4" />
        <path d="M142 165L155 278M156 292L157 306M281 171L275 218" strokeWidth="7" stroke={cream} />
        <g data-soda="">
          <path d="M155 125L149 41L92 29L96 13L166 28L177 128" fill={red} />
          <path d="M166 115L163 88M160 62L155 37L135 33" stroke={cream} strokeWidth="4" fill="none" />
          <path d="M166 130L179 98L219 103L229 129ZM208 121L213 83L253 74L260 112Z" fill={cream} />
          <path d="M183 116L189 107H200M224 107L226 94L244 88" fill="none" strokeWidth="3.5" />
          <g transform="translate(300,109)">
            <g data-orange="">
              <circle r="60" fill={red} />
              <circle r="49" fill={orange} stroke={cream} strokeWidth="7" />
              <path d="M0 -46V46M-46 0H46M-33 -33L33 33M-33 33L33 -33" stroke={cream} strokeWidth="5" />
              <path d="M-4 -57C3 -84 32 -102 60 -90C47 -60 24 -50 -4 -57Z" fill="#75965e" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

export function Baked({ kind }: { kind: "cookie" | "bun" | "butter" }) {
  return (
    <svg
      viewBox="0 0 210 150"
      width="162"
      {...line}
      strokeWidth="4.5"
      fill={orange}
      data-illustration="daybreak-pastry"
      aria-hidden="true"
    >
      <ellipse cx="105" cy="131" rx="75" ry="6" fill={ink} />
      {kind === "cookie" && (
        <g transform="rotate(-12 105 78)">
          <path d="M43 77 C38 116 62 136 111 136Q164 134 163 87Z" fill={brown} />
          <path
            d="M49 55C56 31 85 16 108 22C130 13 165 31 161 50C148 48 143 54 144 63C134 65 131 75 138 80Q141 90 164 88Q161 121 117 125Q84 129 63 112Q27 101 49 55Z"
            fill={pale}
          />
          <path
            d="M93 41L108 36L115 53L97 57ZM113 91L130 98L123 113L108 106ZM65 74L77 66L91 77L78 89Z"
            fill={brown}
            strokeWidth="3.5"
          />
          <path d="M131 44L132 46M107 74L110 76M80 43L78 45M79 103L82 105M55 88L55 90" strokeWidth="6" />
          <path d="M156 70L163 61L173 69L169 75ZM175 86L183 81L188 90L179 94Z" />
        </g>
      )}
      {kind === "bun" && (
        <g transform="rotate(7 105 75)">
          <path d="M38 68Q21 111 62 124C95 138 170 132 171 97L168 60Z" />
          <path
            d="M140 54C164 76 133 105 84 96C35 90 32 31 110 28C178 22 210 108 109 117Q31 117 32 71C31 42 67 23 92 26"
            fill={pale}
          />
          <path d="M89 85C59 65 95 42 117 53C147 67 105 82 98 70" fill="none" />
          <path
            d="M45 68L54 79M51 54L97 103M73 42L128 102M100 39L147 89M135 43L151 61"
            stroke={cream}
            strokeWidth="7"
          />
        </g>
      )}
      {kind === "butter" && (
        <g transform="rotate(-8 105 75)">
          <path d="M62 62Q6 88 30 126Q49 141 72 88H135Q159 153 182 119Q194 76 144 61Z" />
          <path
            d="M60 41Q27 54 29 85Q58 87 62 111Q74 115 93 82L91 49ZM151 40Q186 50 183 84Q155 88 150 111Q138 113 122 81L119 50Z"
            fill={pale}
          />
          <path d="M53 39Q106 1 156 39L128 93Q103 80 82 94Z" />
          <path
            d="M79 41Q99 31 116 34M67 61L79 82M141 50L125 80M42 73L49 65M162 57L171 74M159 112L166 119"
            stroke={cream}
            fill="none"
            strokeWidth="5"
          />
        </g>
      )}
    </svg>
  );
}

export function RoastBag() {
  return (
    <svg
      viewBox="0 0 418 334"
      width="100%"
      {...line}
      strokeWidth="5"
      fill={cream}
      role="img"
      aria-label="Two coffee beans and an illustrated bag of First Light blend."
      data-illustration="daybreak-bag"
    >
      <g transform="translate(210 165)">
        <g data-dawn="" stroke={yellow} strokeWidth="4.5">
          <circle fill={red} r="134" />
          {Array.from({ length: 40 }, (_, i) => (
            <path key={i} transform={"rotate(" + i * 9 + ")"} d={i % 2 ? "M0 -146V-156" : "M0 -145V-171"} />
          ))}
        </g>
      </g>
      <ellipse cx="210" cy="313" rx="119" ry="10" fill={ink} />
      <g transform="rotate(9 215 175)">
        <path d="M113 37L256 26H305L290 72L317 110L328 299L292 313H112L124 117L129 81Z" fill={orange} />
        <path d="M114 31H304L298 68L272 91L290 314H112L122 101L132 70L112 68Z" />
        <path
          d="M287 308L307 262L285 104M134 69L294 68M112 48L300 48M124 100H271M117 272H283"
          fill="none"
          strokeWidth="4"
        />
        <path d="M121 126H278L285 248H116Z" fill={red} />
        <path
          d="M131 212L137 192L147 210L161 184L173 212L187 197L203 212L217 191L235 209L245 194L257 213L268 203"
          fill="none"
          stroke={yellow}
          strokeWidth="4"
        />
        <path d="M153 204A47 47 0 0 1 247 204Z" fill={yellow} />
        <path
          d="M176 181V188M222 181V188M186 188Q197 200 212 188M144 231H259M140 287H221M252 287H259"
          fill="none"
          strokeWidth="6"
        />
      </g>
      {[
        [59, 142, -30],
        [359, 179, 23],
      ].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <g data-bean="">
            <ellipse rx="21" ry="32" fill={brown} />
            <path d="M0 -30C-29 -10 26 9 0 32" fill="none" />
            <path d="M8 -22Q15 -20 15 -12" stroke={pale} strokeWidth="3.5" fill="none" />
          </g>
        </g>
      ))}
      <Shimmer x={84} y={59} size={0.72} />
      <Shimmer x={328} y={277} size={0.69} />
    </svg>
  );
}

/** Screen-printed sun and off-register halftone layers behind the walking cup. */
export function Sunrise() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 580 510"
      aria-hidden="true"
      data-illustration="daybreak-sunrise"
    >
      <defs>
        <pattern
          id="sun-dot"
          x="0"
          y="0"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <circle cx="3" cy="3" r="1.2" fill="#fc9843" />
        </pattern>
      </defs>
      <g transform="translate(295 252)">
        <g data-sky="">
          <circle r="215" fill="url(#sun-dot)" transform="translate(13 12)" />
          <circle r="213" fill="#ffbb46" />
          <g data-beams="">
            {Array.from({ length: 18 }, (_, i) => (
              <path
                key={i}
                d="M0 0L-15 -212Q0 -214 15 -212Z"
                fill="#ffcf5e"
                transform={`rotate(${i * 20})`}
              />
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}

/** A strip of checkerboard paper that keeps smooth joins as the ribbon curves. */
export function Checks() {
  const wave = (x: number) => Math.round(100 * (26 + 14 * Math.sin((x / 600) * 2 * Math.PI))) / 100;
  const tiles = Array.from({ length: 76 }, (_, i) => {
    const x = 24 * i;
    const y = (i % 2) * 22;
    return (
      <path
        key={i}
        d={`M${x} ${wave(x) + y}L${x + 24} ${wave(x + 24) + y}v22.3L${x} ${wave(x) + y + 22.3}Z`}
      />
    );
  });
  const outline = Array.from({ length: 77 }, (_, i) => `${i * 24},${wave(i * 24)}`).join(" ");
  return (
    <svg
      viewBox="0 0 1824 96"
      data-checks=""
      aria-hidden="true"
      data-illustration="daybreak-checks"
      fill={ink}
      preserveAspectRatio="none"
    >
      <polygon points={outline + " 1824,96 0,96"} fill={cream} />
      {tiles}
      <polyline points={outline} strokeWidth="2.5" stroke={ink} fill="none" />
      <polyline points={outline} transform="translate(0 44)" strokeWidth="2.5" stroke={ink} fill="none" />
    </svg>
  );
}

export function Drink({ note, temp }: { note: string; temp: string }) {
  const iced = temp === "Iced",
    fruit = note === "Fruity",
    sweet = note === "Sweet",
    creamy = note === "Creamy";
  const liquid = fruit ? (iced ? orange : "#bccf73") : creamy ? pale : sweet ? "#d37c45" : brown;
  return (
    <svg
      width="100%"
      viewBox="0 0 100 100"
      aria-hidden="true"
      data-illustration="daybreak-drink"
      {...line}
      strokeWidth="3.3"
      fill={cream}
    >
      <ellipse cx="50" cy="88" rx="32" ry="4" fill={ink} stroke="none" />
      {iced ? (
        <g>
          <path d="M21 25L28 80Q30 92 70 84Q74 84 75 79L80 25Z" />
          <path d="M25 42L31 78Q50 86 72 78L77 42Z" fill={liquid} />
          <path d="M23 26L25 45 Q33 52 49 46T77 45L79 26Z" fill={creamy ? "#af5939" : brown} />
          <path d="M22 25Q49 31 80 25" fill="none" strokeWidth="2" />
          <path d="M31 36L36 71M69 67L71 57" fill="none" stroke={cream} />
          <path d="M32 24L36 14L49 19L47 26ZM45 26L52 12L67 16L64 28" fill={cream} />
          {sweet && (
            <path d="M21 25Q17 17 30 15Q25 9 41 9Q38 4 54 4Q64 6 64 11Q76 9 73 18Q83 18 81 25Q51 31 21 25" />
          )}
          <path d="M34 56L29 9L15 6" fill="none" strokeWidth="7" />
          <path d="M34 56L29 9L15 6" fill="none" stroke={red} strokeWidth="2.8" />
          {fruit && (
            <g>
              <circle cx="75" cy="23" r="14" fill={orange} />
              <path d="M65 23H85M75 13V33M68 16L82 30M82 16L68 30" strokeWidth="2" stroke={cream} />
            </g>
          )}
          <path d="M43 66L51 54L61 62L54 73Z" fill={cream} strokeWidth="2.3" />
        </g>
      ) : (
        <g>
          <path
            d="M36 27Q43 21 36 14M48 24Q42 18 49 13Q52 10 50 5M59 24Q65 20 61 14"
            strokeWidth="3"
            fill="none"
          />
          <ellipse cx="48" cy="81" rx="38" ry="6" fill={yellow} />
          <path d="M69 47C96 35 99 65 68 68" strokeWidth="12" fill="none" />
          <path d="M69 47C96 35 99 65 68 68" strokeWidth="5" fill="none" stroke={cream} />
          <path
            d="M15 40Q15 81 39 81H55Q76 81 76 40Z"
            fill={sweet ? yellow : fruit ? cream : creamy ? "#ffc6b1" : red}
          />
          <ellipse cx="45.5" cy="41" rx="30.5" ry="9.5" />
          <ellipse cx="45.5" cy="42" rx="25" ry="6" stroke="none" fill={liquid} />
          {creamy && <path d="M46 46C28 38 45 36 46 41C52 35 63 40 46 46Z" stroke="none" />}
          {sweet && <path d="M33 41L37 40M41 43L46 42M50 41L53 40" strokeWidth="2.2" />}
          {fruit && <path d="M48 42Q51 24 67 24Q63 42 48 42Z" fill="#b5d67e" strokeWidth="2.5" />}
          <path d="M35 65A11 11 0 0 1 57 65ZM31 69H61" strokeWidth="2.7" fill={cream} />
        </g>
      )}
    </svg>
  );
}

export function Hills() {
  return (
    <svg
      width="100%"
      height="100%"
      aria-hidden="true"
      data-illustration="daybreak-hills"
      viewBox="0 0 1300 400"
      preserveAspectRatio="none"
      fill="none"
      stroke="#ffc36f"
      strokeWidth="1.4"
    >
      <g data-fields="">
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            transform={`translate(0 ${i * 14})`}
            d="M-15 255Q70 233 214 259T532 193Q638 134 700 151T890 162T1098 91Q1140 65 1203 77T1315 71"
          />
        ))}
      </g>
    </svg>
  );
}

export function Bean() {
  return (
    <svg
      viewBox="0 0 52 64"
      width="100%"
      data-illustration=""
      aria-hidden="true"
      {...line}
      strokeWidth="4"
      fill={brown}
    >
      <ellipse cx="26" cy="32" rx="21" ry="29" />
      <path d="M27 3C3 30 48 35 25 61" fill="none" />
      <path d="M33 13Q38 16 39 23" fill="none" stroke={pale} strokeWidth="3" />
    </svg>
  );
}

export function Stars() {
  return (
    <svg viewBox="0 0 30 21" width="30" aria-hidden="true" data-illustration="" fill={red}>
      <path d="M9 1Q9 10 18 11Q9 12 9 21Q8 12 0 11Q8 10 9 1ZM24 0Q24 5 30 6Q24 7 24 13Q23 7 18 6Q23 5 24 0Z" />
    </svg>
  );
}

export function CoffeeSeal() {
  return (
    <svg viewBox="0 0 130 130" width="100%" aria-hidden="true" data-illustration="daybreak-seal">
      <defs>
        <path id="db-stamp" d="M65,65 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="65" cy="65" r="60" strokeWidth="4" stroke={ink} fill={cream} />
      <circle cx="65" cy="65" r="34" strokeWidth="3" stroke={ink} fill={orange} />
      <path d="M65 34V96M34 65H96M43 43L87 87M43 87L87 43" stroke={cream} strokeWidth="5" />
      <text fontSize="13" fontWeight="900" letterSpacing="2.3px" fill={ink}>
        <textPath href="#db-stamp" startOffset="1.6%">
          CITRUS FIZZ ✦ CITRUS FIZZ ✦
        </textPath>
      </text>
    </svg>
  );
}

export function Dripper() {
  return (
    <svg
      viewBox="0 -36 306 196"
      width="100%"
      role="img"
      aria-label="Water flowing through a paper filter into a glass coffee server"
      data-illustration="daybreak-dripper"
      {...line}
      strokeWidth="3.8"
      fill={cream}
    >
      <circle data-brew-light="" cx="153" cy="65" r="88" stroke="none" fill={yellow} />
      <g fill="none" strokeWidth="5">
        <path data-water="" stroke="#3a9689" d="M154 7Q157 -25 122 -26H92" />
        <path data-swirl="" stroke={brown} d="M65 100C-32 148 335 141 249 99L248 110M249 99L260 97" />
        <path
          data-steam=""
          stroke={red}
          d="M130 0C144 -14 120 -13 134 -29M151 -3C165 -17 141 -16 155 -32M171 0C185 -14 161 -13 175 -29"
        />
      </g>
      <ellipse cx="154" cy="145" rx="82" ry="7" fill={ink} />
      <path d="M194 97Q233 80 229 111Q224 131 192 124" fill="none" strokeWidth="10" />
      <path d="M194 97Q233 80 229 111Q224 131 192 124" fill="none" strokeWidth="3.6" stroke={red} />
      <path
        d="M116 75H191Q186 96 199 121Q209 140 190 144H117Q94 144 105 121Q119 97 116 75Z"
        fill="#ffe1be"
      />
      <g data-coffee="">
        <path d="M114 115Q140 106 156 114T193 116Q206 142 188 142H119Q102 141 114 115Z" fill={brown} />
        <path d="M118 115Q147 124 192 117" stroke={pale} strokeWidth="2.5" fill="none" />
      </g>
      <path d="M124 96L118 125M116 130V132" stroke={cream} strokeWidth="4" />
      <path d="M93 74H211V83H93Z" fill={red} />
      <path d="M196 31Q243 24 227 49Q215 65 179 53" fill="none" strokeWidth="10" />
      <path d="M196 31Q243 24 227 49Q215 65 179 53" fill="none" strokeWidth="3.6" stroke={red} />
      <path d="M93 23H211L173 74H132Z" fill={yellow} />
      <path d="M105 22L110 10L118 14L132 8L140 12L154 6L163 12L172 8L181 14L193 9L198 22Z" />
      <path d="M91 21H213V30H91Z" fill={orange} />
      <path
        d="M118 37L137 62M139 37L148 62M159 37L156 62M181 37L168 62"
        stroke={ink}
        fill="none"
        strokeWidth="3"
      />
      <path data-drop="" d="M155 85Q140 105 155 105Q170 105 155 85Z" fill={brown} strokeWidth="2.6" />
      <Shimmer x={49} y={77} size={0.6} />
      <Shimmer x={256} y={68} size={0.5} />
      <path d="M63 35L49 26M72 24L69 13M233 4L229 15M243 20L251 12" stroke={red} />
    </svg>
  );
}

/** Tilt the screen of dots so the warm ridge fades into the paper sky. */
export function CoffeeHorizon({ edition }: { edition: "opening" | "closing" }) {
  const id = "press-" + edition;
  return (
    <svg
      aria-hidden="true"
      data-illustration="daybreak-horizon"
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
    >
      <defs>
        {[1, 1.8, 2.45].map((radius, i) => (
          <pattern
            key={i}
            id={id + i}
            width="7"
            height="7"
            patternTransform="rotate(-23)"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3.5" cy="3.5" r={radius} fill="#ee651b" />
          </pattern>
        ))}
      </defs>
      <g data-horizon="">
        <path
          d="M0 72C223 257 400 115 611 155S849 345 1062 215S1266 192 1440 8V340H0Z"
          opacity=".74"
          fill={`url(#${id}0)`}
        />
        <path
          d="M0 128C245 287 386 157 607 195S869 366 1071 237S1282 237 1440 61V340H0Z"
          opacity=".46"
          fill={`url(#${id}1)`}
        />
        <path
          d="M0 173C183 312 427 185 613 228S877 394 1103 257S1340 222 1440 113V340H0Z"
          opacity=".38"
          fill={`url(#${id}2)`}
        />
        <path d="M0 239C238 367 383 223 578 262S939 383 1133 284S1367 266 1440 185V340H0Z" fill="#ffb147" />
      </g>
    </svg>
  );
}

export function Taste({ fruit }: { fruit: "apple" | "hazelnut" }) {
  return (
    <svg
      {...line}
      aria-hidden="true"
      data-illustration="daybreak-taste"
      viewBox="0 0 52 55"
      strokeWidth={3}
    >
      {fruit === "apple" ? (
        <>
          <path
            d="M24 15C3 7 -2 35 12 48Q16 54 26 50Q34 54 40 48C54 30 48 7 24 15Z"
            fill={red}
            stroke={cream}
          />
          <path d="M13 25Q14 21 18 21M25 17Q25 10 19 6" fill="none" stroke={cream} />
          <path d="M25 15Q29 0 44 4Q38 16 25 15Z" fill="#9ac67a" stroke={cream} />
        </>
      ) : (
        <>
          <path d="M20 19Q17 2 3 4Q4 21 20 19Z" fill="#9ac67a" stroke={cream} />
          <path d="M22 14Q29 2 42 6Q37 14 22 14Z" fill="#9ac67a" stroke={cream} />
          <path d="M5 36Q11 7 30 12Q47 16 45 33Q44 45 32 51Q14 52 5 36Z" fill={pale} stroke={cream} />
          <path d="M8 28Q20 -1 39 18C28 18 19 23 8 28Z" fill={brown} />
          <path d="M16 34Q19 41 27 44" fill="none" />
        </>
      )}
    </svg>
  );
}

export function QuestionCup() {
  return (
    <svg
      {...line}
      aria-hidden="true"
      data-illustration="daybreak-question"
      viewBox="0 0 86 86"
      fill="none"
      strokeWidth="4.2"
    >
      <path
        data-steam-query=""
        pathLength={1}
        d="M23 16C21 -2 57 -3 53 15C51 25 38 19 38 29"
        strokeWidth="7"
      />
      <circle cx="38" cy="38" r="3.8" stroke="none" fill={ink} />
      <path d="M60 51Q85 42 77 60Q72 68 58 64" fill={yellow} />
      <path d="M5 77H79Q76 84 66 84H14Q8 84 5 77Z" fill={red} />
      <path d="M11 47H65Q63 76 47 76H28Q15 74 11 47Z" fill={yellow} />
      <path d="M26 55V58M48 55V58M32 62Q37 69 43 62" />
    </svg>
  );
}
