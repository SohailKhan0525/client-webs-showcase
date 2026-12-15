/** Three pages from the same sketchbook. */
export function DesignSketch() {
  return (
    <svg viewBox="0 0 250 152" fill="none" aria-hidden="true" data-illustration="design">
      <g transform="rotate(-9 121 70)">
        <path d="M36 33h157v97H36z" fill="#e2e8ff" />
        <path d="M48 19h156v98H48z" fill="#f7f9ff" stroke="#7889ff" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="64" y="100" fontSize="86" fill="#2c49ed" fontFamily="Instrument Serif" fontStyle="italic">
          Aa
        </text>
        <path d="M59 102h128M59 43h128" stroke="#92a4ff" />
        <path data-draft="" pathLength="1" d="M120 91Q162 21 206 56" stroke="#304fff" strokeWidth="2" />
        <path d="M120 91l42-70 44 35" stroke="#304fff" />
        <g fill="white" stroke="#304fff" strokeWidth="1.7">
          <circle cx="162" cy="21" r="4" />
          <path d="M116 87h8v8h-8zM202 52h8v8h-8z" />
        </g>
      </g>
      {["#92afff", "#5777ff", "#2948ef"].map((fill, i) => (
        <rect
          key={fill}
          data-swatch=""
          x={57 + i * 23}
          y={116 - i * 3.4}
          width="22"
          height="22"
          fill={fill}
          rx="5"
          stroke="white"
          strokeWidth="2"
          transform={"rotate(-9 " + (68 + i * 23) + " 128)"}
        />
      ))}
      <g data-symbol="" strokeWidth="2.6" stroke="white" fill="#304ffe">
        <path d="M175 69l46 32-23 4-10 21z" />
      </g>
    </svg>
  );
}
export function BuildSketch() {
  return (
    <svg viewBox="0 0 250 152" fill="none" aria-hidden="true" data-illustration="development">
      <g transform="rotate(-7 120 76)">
        <rect x="30" y="35" width="155" height="99" rx="9" fill="#dfe5ff" />
        <rect x="38" y="21" width="155" height="103" rx="8" fill="white" stroke="#5870fe" strokeWidth="1.7" />
        <path d="M38 41h155" stroke="#9eaefe" />
        {[49, 58, 67].map((x) => (
          <circle key={x} cx={x} cy="31" r="2.4" fill="#6981ff" />
        ))}
        <path
          data-draft=""
          pathLength="1"
          d="M86 65L69 82l17 17m32-37-16 40m32-37 17 17-17 17"
          stroke="#314fff"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(-7 120 76)" stroke="#91a5ff" strokeWidth="2">
        {[54, 68, 82, 96, 110].map((y, i) => (
          <path data-swatch="" key={y} d={"M47 " + y + "h" + (i % 2 ? 6 : 11)} />
        ))}
      </g>
      <g data-symbol="" transform="rotate(12 184 88)">
        <rect x="161" y="53" width="50" height="82" fill="#304ffe" stroke="#fff" strokeWidth="3" rx="10" />
        <path d="M181 62h11m-13 64h14" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M185 76q1 16 16 17-15 1-16 17-1-16-16-17 15-1 16-17" fill="white" />
      </g>
    </svg>
  );
}
export function LaunchSketch() {
  return (
    <svg viewBox="0 0 250 152" fill="none" aria-hidden="true" data-illustration="launch">
      <g transform="rotate(-16 126 74)" stroke="#4e65fa" strokeWidth="1.6">
        <circle cx="126" cy="74" r="59" fill="#eff2ff" />
        <ellipse cx="126" cy="74" rx="30" ry="59" />
        <path d="M123 16v117M67 74h118M76 44q50 12 100 0M76 104q50 -12 100 0" />
        <path
          data-draft=""
          pathLength="1"
          d="M71 52C-69 119 226 100 220 67q-1-11-38-16"
          stroke="#2742ec"
          strokeWidth="2.5"
        />
      </g>
      {[
        [91, 38],
        [168, 100],
        [114, 83],
      ].map(([cx, cy]) => (
        <circle key={cx} data-swatch="" cx={cx} cy={cy} r="6" fill="#284aff" stroke="#fff" strokeWidth="2" />
      ))}
      <g data-symbol="">
        <path d="M167 31l46-18-13 51-10-19-20 2 11-7z" fill="#2949ff" stroke="white" strokeWidth="2" />
        <path d="M169 44l43-31-29 28" fill="#c5cfff" />
      </g>
      <path
        fill="#3551ff"
        d="M54 95q1 16 17 17-16 1-17 17-1-16-17-17 16-1 17-17M83 17q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11"
      />
    </svg>
  );
}

export function Flight() {
  return (
    <svg aria-hidden="true" data-illustration="journey" className="flight" viewBox="0 0 530 180" fill="none">
      <path
        data-route=""
        d="M8 132C122 57 222 206 263 99C307-9 149 44 211 109Q265 162 398 67"
        pathLength="1"
        stroke="#879dff"
        strokeWidth="2"
      />
      <g data-plane="" transform="translate(398 67) rotate(-18)">
        <g transform="translate(-30 -53)">
          <path fill="#d9e3ff" d="M0 39 134 1 90 103 61 66 42 90 31 55z" />
          <path fill="#86a5ff" d="M0 39 134 1 31 55z" />
          <path fill="#365aff" d="M31 55 134 1 49 64l-7 26z" />
          <path fill="#fff" d="M49 64 134 1 90 103z" />
        </g>
      </g>
    </svg>
  );
}

/** A small emissive visor and ceramic shell link the studio to Zaheer’s AI projects. */
export function StudioBot() {
  return (
    <svg viewBox="0 0 360 245" aria-hidden="true" data-illustration="zaheer-robot">
      <defs>
        <radialGradient id="porcelain" cx=".31" cy=".11" r=".89">
          <stop stopColor="#fff" />
          <stop offset=".45" stopColor="#edf4ff" />
          <stop offset=".78" stopColor="#a8bde8" />
          <stop offset=".93" stopColor="#8298d6" />
          <stop offset="1" stopColor="#d4e9ff" />
        </radialGradient>
        <linearGradient id="titanium" x1="0" x2=".28" y2="1">
          <stop stopColor="#e2fdff" />
          <stop offset=".3" stopColor="#7794ff" />
          <stop offset=".64" stopColor="#193ff5" />
          <stop offset=".88" stopColor="#0d1983" />
          <stop offset="1" stopColor="#9fbfff" />
        </linearGradient>
        <radialGradient id="visor" cx=".7" cy="1">
          <stop stopColor="#1946af" />
          <stop offset=".79" stopColor="#081539" />
          <stop offset="1" stopColor="#030a21" />
        </radialGradient>
        <radialGradient id="robot-shadow">
          <stop stopColor="#153caa" stopOpacity=".27" />
          <stop offset="1" stopColor="#1239ad" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glint" x2=".2" y2="1">
          <stop stopColor="white" stopOpacity=".6" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse fill="url(#robot-shadow)" cx="168" cy="215" rx="89" ry="13" />
      <g stroke="#6f90fc" fill="none" strokeWidth="1.1" opacity=".7">
        <ellipse transform="rotate(-15 170 133)" cx="170" cy="133" rx="157" ry="44" />
        <ellipse transform="rotate(-24 170 133)" cx="170" cy="133" rx="159" ry="39" strokeDasharray="4 6" />
      </g>
      <path
        fill="#2c4eff"
        d="M43 53q2 16 15 17-14 1-15 18-1-16-16-18 14-2 16-17M304 143q2 19 17 20-16 2-17 21-1-18-17-21 15-2 17-20"
      />
      <circle cx="81" cy="186" r="6" fill="url(#titanium)" />
      <g data-bot="">
        <g transform="rotate(-9 154 116)">
          <path d="m151 74-7-39" fill="none" stroke="#6176ae" strokeWidth="5" />
          <circle fill="url(#titanium)" cx="144" cy="29" r="11" />
          <rect x="62" y="91" width="190" height="60" rx="26" fill="url(#titanium)" />
          <rect fill="url(#porcelain)" x="75" y="48" width="165" height="144" rx="63" stroke="#a7bdf2" />
          <rect fill="url(#titanium)" x="98" y="76" width="134" height="94" rx="44" />
          <rect fill="url(#visor)" x="101" y="78" width="129" height="87" rx="42" />
          <path fill="url(#glint)" d="M110 115q9-36 47-33h30q15 1 24 10-68-4-98 41z" />
          <g fill="#80edff" data-blink="">
            <rect x="138" y="108" width="12" height="26" rx="6" />
            <rect x="191" y="108" width="12" height="26" rx="6" />
          </g>
          <path d="M163 135q7 9 15 0" stroke="#80edff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path
            d="M94 76q13-22 51-23"
            stroke="white"
            opacity=".9"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <g data-wave="" transform="rotate(17 271 127)">
          <g fill="url(#porcelain)" stroke="#7f9edd" strokeWidth=".9">
            <rect x="252" y="49" width="16" height="58" rx="8" transform="rotate(-15 261 100)" />
            <rect x="272" y="45" width="17" height="62" rx="9" transform="rotate(12 278 99)" />
            <rect x="246" y="84" width="54" height="51" rx="23" />
            <rect x="287" y="75" width="16" height="30" rx="8" transform="rotate(24 294 90)" />
            <rect x="266" y="78" width="18" height="31" rx="9" transform="rotate(9 273 90)" />
            <rect x="247" y="89" width="35" height="18" rx="9" transform="rotate(-14 249 90)" />
          </g>
          <path
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            stroke="#3156ff"
            d="M301 39q9 3 12 13m-10-23q14 3 20 17"
          />
        </g>
      </g>
    </svg>
  );
}
