import { memo, useId } from "react";

/** A fan of original paths through the instrument. The phase differences
 * across the fan leave a narrow waist just behind the reflective mesh. */
export const Beams = memo(function Beams() {
  const id = useId().replace(/[^A-Za-z0-9_-]/g, "") + "beam";
  return (
    <svg
      width="100%"
      height="100%"
      aria-hidden="true"
      viewBox="0 0 1200 650"
      preserveAspectRatio="none"
      fill="none"
      data-illustration="score"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop stopColor="#93efff" stopOpacity="0" />
          <stop offset=".17" stopColor="#91bcff" />
          <stop offset=".42" stopColor="#9b6bff" />
          <stop offset=".71" stopColor="#8acaee" />
          <stop offset=".91" stopColor="#c490ff" />
          <stop offset="1" stopColor="#f4beff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + "flash"}>
          <stop stopColor="#c0fcff" />
          <stop offset=".6" stopColor="#c3afff" />
          <stop offset="1" stopColor="#f6e8ff" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        {Array.from({ length: 45 }, (_, j) => {
          const n = j - 22;
          const d = `M -28 ${443 + n * 8} C 188 ${245 + n * 10}, 240 ${337 - n * 10}, 495 ${309 + n * 1.45} S 826 ${325 - n * 14}, 974 ${286 + n * 3} S 1200 ${420 + n * 12}, 1240 ${119 - n * 10}`;
          return (
            <path
              d={d}
              key={j}
              opacity={0.085 + (22 - Math.abs(n)) * 0.008}
              strokeWidth={j % 9 === 0 ? 1.6 : 0.8}
            />
          );
        })}
      </g>
      {[-21, -8, -2, 5, 14, 22].map((n, i) => (
        <path
          key={n}
          data-packet=""
          pathLength="1"
          stroke={`url(#${id}flash)`}
          strokeDasharray=".053 .947"
          strokeDashoffset="1"
          strokeWidth={1.4}
          strokeLinecap="round"
          opacity={0.42 + 0.07 * i}
          d={`M -28 ${443 + n * 8} C 188 ${245 + n * 10}, 240 ${337 - n * 10}, 495 ${309 + n * 1.45} S 826 ${325 - n * 14}, 974 ${286 + n * 3} S 1200 ${420 + n * 12}, 1240 ${119 - n * 10}`}
        />
      ))}
    </svg>
  );
});
