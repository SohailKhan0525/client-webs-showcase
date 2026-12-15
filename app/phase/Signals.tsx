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

/** A keyboard readout and a second, miniature print for the jacket. */
export function PianoRoll({ steps, step, cursor }: { steps: number[]; step: number; cursor?: number }) {
  return (
    <svg
      data-illustration="piano-roll"
      aria-hidden="true"
      viewBox="0 0 400 48"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      {steps.map((v, i) => (
        <g key={i}>
          <path d={`M${25 * i} 3v42`} stroke="currentColor" opacity={i % 4 === 0 ? 0.45 : 0.13} />
          {(i === step || i === cursor) && (
            <rect x={25 * i} width="25" height="48" fill="currentColor" opacity=".22" />
          )}
          <rect
            data-score-note=""
            x={25 * i + 3}
            y={v === -1 ? 23 : 41 - v * 5.5}
            width={v === -1 ? 8 : 19}
            height={v === -1 ? 2 : 4}
            rx="1.1"
            fill={step === i ? "white" : "currentColor"}
            opacity={v === -1 ? 0.4 : 0.94}
          />
        </g>
      ))}
    </svg>
  );
}

/** An illustrative note envelope. The faders change the tail length and
 * the brightness of the harmonics, just as they do in the voice graph. */
export const Oscillator = memo(function Oscillator({
  wave,
  cutoff,
  decay,
}: {
  wave: OscillatorType;
  cutoff: number;
  decay: number;
}) {
  const points: string[] = [];
  const envelope: string[] = [];
  const brightness = Math.log(cutoff / 200) / Math.log(40);
  for (let i = 0; i <= 600; i++) {
    const t = i / 600;
    const cycle = (t * 6) % 1;
    const sine = Math.sin(cycle * 2 * Math.PI);
    const value =
      wave === "square"
        ? cycle < 0.5
          ? 1
          : -1
        : wave === "sawtooth"
          ? 2 * cycle - 1
          : wave === "triangle"
            ? (2 / Math.PI) * Math.asin(sine)
            : sine;
    const amp = 36 * Math.exp((-t * 1.6) / decay) * Math.min(1, t * 30);
    const filtered = (sine * (1 - brightness) + value * brightness) * (0.55 + 0.45 * brightness);
    const x = (t * 400).toFixed(1);
    points.push(x + "," + (40 - filtered * amp).toFixed(1));
    envelope.push(x + "," + (40 - amp).toFixed(1));
  }
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      fill="none"
      data-illustration="envelope"
      aria-hidden="true"
    >
      <path d="M0 40H400" stroke="#77778a" strokeDasharray="2 4" />
      {[1, -1].map((direction) => (
        <polyline
          key={direction}
          transform={direction === 1 ? undefined : "translate(0 80) scale(1 -1)"}
          points={envelope.join(" ")}
          stroke="currentColor"
          opacity=".54"
          strokeDasharray="2 3"
        />
      ))}
      <polyline
        data-trace=""
        points={points.join(" ")}
        pathLength="1"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
        strokeDasharray="1"
      />
    </svg>
  );
});

export const Clock = memo(function Clock({ swing, echo }: { swing: number; echo: number }) {
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      data-illustration="clock"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }, (_, i) => {
        const h = i % 4 === 0 ? 68 : i % 2 === 0 ? 48 : 33;
        const x = 4 + 24.5 * (i + (i % 2) * swing);
        return (
          <g key={i} data-tick="">
            <rect x={x} y={40 - h / 2} width="3" height={h} fill="currentColor" />
            {i % 4 === 0 &&
              [1, 2, 3].map((j) => {
                const height = 70 * echo * 0.68 * 0.52 ** (j - 1);
                return (
                  <rect
                    key={j}
                    x={(x + 36.75 * j) % 392}
                    y={40 - height / 2}
                    width="2.1"
                    height={height}
                    fill="#fff"
                    opacity=".78"
                  />
                );
              })}
            {[1, 2, 3].map((j) => (
              <rect
                key={j}
                x={4 + 24.5 * (i + j / 4)}
                y="34"
                width=".9"
                height="12"
                fill="#77789b"
                opacity=".56"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
});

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
