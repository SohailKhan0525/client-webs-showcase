/** Three pages from the same sketchbook. */
export function DesignSketch() {
  return (
    <svg viewBox="0 0 250 152" fill="none" aria-hidden="true" data-illustration="design">
      <g transform="rotate(-9 121 70)">
        <path d="M36 33h157v97H36z" fill="#e2e8ff" />
        <path
          d="M48 19h156v98H48z"
          fill="#f7f9ff"
          stroke="#7889ff"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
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
        <rect
          x="38"
          y="21"
          width="155"
          height="103"
          rx="8"
          fill="white"
          stroke="#5870fe"
          strokeWidth="1.7"
        />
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
    <svg
      aria-hidden="true"
      data-illustration="journey"
      className="flight"
      viewBox="0 0 530 180"
      fill="none"
    >
      <path
        data-route=""
        d="M1 145C128 92 203 197 247 101s-114-40-42 20q54 45 212-65"
        pathLength="1"
        stroke="#879dff"
        strokeWidth="2"
      />
      <g data-plane="" transform="translate(378 5) rotate(-7 57 56)">
        <path fill="#d9e3ff" d="M0 39 134 1 90 103 61 66 42 90 31 55z" />
        <path fill="#86a5ff" d="M0 39 134 1 31 55z" />
        <path fill="#365aff" d="M31 55 134 1 49 64l-7 26z" />
        <path fill="#fff" d="M49 64 134 1 90 103z" />
      </g>
    </svg>
  );
}
