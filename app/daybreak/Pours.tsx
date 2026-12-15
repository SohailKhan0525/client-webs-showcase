// Hand-drawn silhouettes on the same 580 × 510 registration as the runner.
const ink = "#301c16",
  white = "#fff9df",
  red = "#f44b2c",
  amber = "#ffa032";

function Ice({ x, y, angle = 0, size = 1 }: { x: number; y: number; angle?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <path
        d="M-25 -21Q-23 -26 -16 -26H16Q24 -26 25 -19L27 17Q26 24 18 25H-17Q-24 25 -25 18Z"
        fill="#d5ffff"
        strokeWidth="5"
      />
      <path d="M-18 6Q-14 15 -2 16L19 14L18 18L-18 19Z" stroke="none" fill="#63cbbd" />
      <path d="M-16 3L-16 -13Q-16 -16 -9 -16H3M10 -16H11" fill="none" strokeWidth="4.5" />
    </g>
  );
}
function Orange({ x, y, angle = 0, size = 1 }: { x: number; y: number; angle?: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <circle r="53" fill={red} />
      <circle r="43" fill={amber} stroke={white} strokeWidth="6" />
      <path d="M0 -40V40M-40 0H40M-29 -28L29 28M-29 28L29 -28" stroke={white} strokeWidth="5" />
      <path d="M0 -51Q10 -80 45 -74C38 -53 19 -50 0 -51Z" fill="#72ba78" strokeWidth="4.5" />
      <path d="M0 -53L22 -63" fill="none" strokeWidth="3.75" />
    </g>
  );
}
function Straw() {
  return (
    <g fill="none">
      <path d="M225 109L199 23L143 4" strokeWidth="26" />
      <path d="M225 109L199 23L143 4" stroke={red} strokeWidth="15" />
      <path
        d="M154 14L162 3M181 23L189 12M197 44L210 36M205 71L218 63M213 98L226 90"
        stroke={white}
        strokeWidth="6"
        strokeLinecap="butt"
      />
    </g>
  );
}

export function Toppings() {
  return (
    <>
      <g data-garnish="ice" opacity="0">
        <path d="M157 104L162 88Q270 64 384 90L391 107Z" fill={ink} />
        <Straw />
        <Ice x={310} y={67} angle={-24} size={1.25} />
        <Ice x={251} y={84} angle={18} size={1.16} />
        <Ice x={347} y={90} angle={12} size={0.79} />
        <path
          d="M140 107Q146 91 168 92Q287 101 380 92Q392 92 397 106L400 125Q267 151 140 126Z"
          fill="#74d9c6"
        />
        <path
          d="M157 108Q190 114 249 114M267 113H280M341 111L376 108"
          stroke={white}
          fill="none"
          strokeWidth="6"
        />
        <path d="M167 160Q180 226 179 238M182 252L183 262" stroke={white} strokeWidth="5" fill="none" />
      </g>
      <g data-garnish="orange" opacity="0">
        <path d="M157 108L167 94Q263 78 381 96L390 111Z" fill={ink} />
        <Straw />
        <path d="M147 103Q159 80 179 95Q190 75 216 92Q225 71 247 84Q280 64 310 83Q349 75 365 90L385 98Q392 120 382 129Q255 149 145 119Z" />
        <path d="M148 111Q272 129 392 108L397 127Q271 153 142 127Z" fill={amber} />
        <Orange x={335} y={86} angle={-8} size={1.17} />
        <g fill={white} strokeWidth="3">
          <circle cx="193" cy="193" r="7" />
          <circle cx="188" cy="169" r="4" />
          <circle cx="344" cy="266" r="6" />
          <circle cx="331" cy="282" r="3" />
          <circle cx="220" cy="281" r="5" />
        </g>
      </g>
    </>
  );
}
export function Shades() {
  return (
    <g data-shades="" opacity="0" strokeWidth="7">
      <path d="M179 183L202 182M362 182L373 180M265 194Q284 179 298 194" fill="none" />
      <path
        d="M202 178Q232 169 265 180C278 242 206 241 202 178ZM295 181Q328 169 358 177Q359 222 330 224Q302 225 295 181Z"
        fill="#332a36"
      />
      <path
        d="M214 196L226 182M220 209L242 184M307 196L319 182M314 209L336 184"
        strokeWidth="5"
        fill="none"
        stroke={white}
      />
    </g>
  );
}
export function GarnishOrbit() {
  return (
    <g>
      <g data-orbit="ice" opacity="0">
        <Ice x={77} y={39} angle={18} size={1.1} />
        <Ice x={548} y={395} angle={-18} />
        <Ice x={513} y={374} angle={36} size={0.58} />
      </g>
      <g data-orbit="orange" opacity="0">
        <Orange x={64} y={36} angle={-14} size={0.69} />
        <Orange x={544} y={384} angle={15} size={0.66} />
        <path
          d="M548 326Q529 284 549 285Q570 286 548 326ZM511 349Q478 342 481 331Q486 316 511 349Z"
          fill={amber}
          strokeWidth="4"
        />
      </g>
    </g>
  );
}
