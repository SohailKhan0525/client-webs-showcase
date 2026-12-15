import { memo } from "react";

export const Orbit = memo(function Orbit() {
  return (
    <svg viewBox="0 0 1000 850" width="100%" height="100%" fill="none" aria-hidden="true">
      <g fill="#a2bbff">
        {Array.from({ length: 175 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 1092 + 101 * i * i) % 997}
            cy={(i * 951 + 13 * i * i) % 839}
            r={i % 6 === 0 ? 1.2 : 0.7}
            opacity={0.22 + (i % 4) * 0.13}
          />
        ))}
      </g>
      <g stroke="#b4bdff" strokeWidth=".85">
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            opacity={0.08 + i * 0.006}
            d={`M-20 ${615 + i * 4} C220 ${600 - i * 4} 300 ${320 + i * 12} 550 ${420 + i * 7} S900 ${450 - i * 4} 1080 ${50 + i * 10}`}
          />
        ))}
      </g>
    </svg>
  );
});

export function Mark() {
  return (
    <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.1" strokeLinecap="round">
        <path d="M2 22 8 12M6 28 18 6M14 29 27 5M23.5 28 35.5 6M34 22 40 12" />
      </g>
    </svg>
  );
}

export function Tape({ steps, index }: { steps: number[]; index: number }) {
  return (
    <svg
      data-illustration=""
      aria-hidden="true"
      viewBox="0 0 768 58"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
    >
      {steps.map((val, i) => (
        <g key={i} fill={i === index ? "#eff6ff" : i < index ? "#a8c5ff" : "#9b9feb"}>
          {Array.from({ length: 12 }, (_, j) => {
            const h =
              val === -1
                ? 3
                : Math.round(
                    4 + (val + 5) * 4.3 * (1 - j / 14) * (0.3 + Math.abs(Math.sin(48 * i + j * 83)) * 0.7),
                  );
            return (
              <rect
                key={j}
                x={i * 48 + j * 4}
                y={29 - h / 2}
                width={1.6}
                height={h}
                opacity={0.72 + (j % 3) * 0.12}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export const Spectrum = memo(function Spectrum({ variant }: { variant: number }) {
  return (
    <svg
      data-illustration=""
      aria-hidden="true"
      viewBox="0 0 360 128"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      fill="none"
    >
      {Array.from({ length: 22 }, (_, i) => {
        const points: string[] = [];
        for (let j = 0; j <= 120; j++) {
          const x = j / 120;
          const phase = i * 0.079;
          const amp = Math.sin(Math.PI * x) ** 1.1;
          const y =
            Math.sin((2 + variant) * Math.PI * x * 1.6 + phase * 2) * 0.68 +
            Math.cos(x * 18 - phase) * 0.32;
          points.push(`${3 * j},${(64 + amp * y * 51 + (i - 11) * 0.9).toFixed(2)}`);
        }
        return (
          <polyline
            points={points.join(" ")}
            key={i}
            stroke="currentColor"
            opacity={0.32 + i * 0.03}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
});

export function Oscillator({ wave }: { wave: OscillatorType }) {
  const waves = {
    custom: "",
    sine: "M0 40 Q25 -25 50 40 T100 40 T150 40 T200 40 T250 40 T300 40 T350 40 T400 40",
    triangle: "M0 40 L25 7 75 73 125 7 175 73 225 7 275 73 325 7 375 73 400 40",
    sawtooth: "M0 73 L100 7 100 73 200 7 200 73 300 7 300 73 400 7",
    square: "M0 7 H50 V73 H100 V7 H150 V73 H200 V7 H250 V73 H300 V7 H350 V73 H400",
  };
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      fill="none"
      data-illustration=""
      aria-hidden="true"
    >
      <path d="M0 40H400" stroke="#77778a" strokeDasharray="2 4" />
      <path
        data-trace=""
        d={waves[wave]}
        pathLength="1"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeDasharray="1"
      />
    </svg>
  );
}

export function Clock({ swing }: { swing: number }) {
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      data-illustration=""
      aria-hidden="true"
    >
      {Array.from({ length: 65 }, (_, i) => {
        const h = i % 8 === 0 ? 68 : i % 4 === 0 ? 40 : 13;
        return (
          <rect
            key={i}
            data-tick=""
            x={2 + i * 6.125 + (i % 4 === 0 && i % 8 !== 0 ? swing * 24.5 : 0)}
            y={40 - h * 0.5}
            width={i % 4 === 0 ? 3 : 1}
            height={h}
            fill={i % 4 === 0 ? "currentColor" : "#464563"}
          />
        );
      })}
    </svg>
  );
}

/** A calibrated halo with sixteen strong ticks, one per sequencer step. */
export const Dial = memo(function Dial({ step = -1 }: { step?: number }) {
  return (
    <svg
      viewBox="0 0 600 600"
      width="100%"
      height="100%"
      data-illustration="dial"
      aria-hidden="true"
      fill="none"
    >
      <circle cx="300" cy="300" r="280" stroke="currentColor" opacity=".16" />
      <circle cx="300" cy="300" r="294" stroke="currentColor" opacity=".24" strokeDasharray="1 8" />
      <circle cx="300" cy="300" r="263" stroke="currentColor" opacity=".12" />
      <circle
        cx="300"
        cy="300"
        r="284"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity=".64"
        strokeDasharray="84 210 28 350 60 500"
        transform="rotate(-45 300 300)"
      />
      {Array.from({ length: 128 }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / 128} 300 300)`}>
          <path
            d={i % 8 === 0 ? "M300 12v20" : "M300 17v6"}
            stroke={step * 8 === i ? "#fff" : "currentColor"}
            strokeWidth={step * 8 === i ? 3 : 1}
            opacity={i % 8 === 0 ? 0.65 : 0.31}
          />
          {i === 8 * step && <circle cx="300" cy="19" r="5" fill="white" />}
          {(i === 14 || i === 84 || i === 120) && (
            <path d="M300 4 Q300 18 287 19 Q300 20 300 34 Q301 20 313 19 Q301 18 300 4" fill="#f2f1ff" />
          )}
        </g>
      ))}
    </svg>
  );
});
