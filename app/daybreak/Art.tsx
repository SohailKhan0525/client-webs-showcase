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
          <g fill={cream} stroke="none">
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
            <circle r="60" fill={red} />
            <circle r="49" fill={orange} stroke={cream} strokeWidth="7" />
            <path d="M0 -46V46M-46 0H46M-33 -33L33 33M-33 33L33 -33" stroke={cream} strokeWidth="5" />
            <path d="M-4 -57C3 -84 32 -102 60 -90C47 -60 24 -50 -4 -57Z" fill="#75965e" />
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
