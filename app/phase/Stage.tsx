import { memo, useId } from "react";
import { Mark } from "./Signals";
import type { Patch } from "./audio";
import s from "./phase.module.css";

/** Project the stage from a vanishing point. The halo responds to the current preset. */
export const Horizon = memo(function Horizon() {
  return (
    <div className={s.horizon} aria-hidden="true" data-illustration="horizon">
      <svg viewBox="0 0 1200 224" width="100%" height="100%" preserveAspectRatio="none">
        <g stroke="currentColor" strokeWidth="0.85" vectorEffect="non-scaling-stroke">
          {Array.from({ length: 49 }, (_, i) => (
            <path key={i} d={`M${600 + (i - 24) * 27} 0l${(i - 24) * 112} 224`} />
          ))}
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} d={`M0 ${(2800 / (20 - i) - 140) * 0.4}h1200`} />
          ))}
        </g>
      </svg>
    </div>
  );
});

/** The newest note enters at the right of this five-column LED meter. */
export function Matrix({ steps, step }: { steps: number[]; step: number }) {
  return (
    <span className={s.matrix} aria-hidden="true">
      {Array.from({ length: 25 }, (_, i) => {
        const pitch = step < 0 ? -1 : steps[(step + 12 + (i % 5)) % 16];
        const level = pitch < 0 ? 0 : 1 + Math.round((4 * pitch) / 7);
        return <i key={i} data-lit={level > 4 - Math.floor(i / 5)} />;
      })}
    </span>
  );
}

/** The landscape is redrawn only if pitches change. One band per step. */
export const Ridges = memo(function Ridges({ steps, variant }: { steps: number[]; variant: number }) {
  const sun = useId();
  const x = [102, 245, 178][variant];
  return (
    <svg
      viewBox="0 0 360 140"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      fill="none"
      data-illustration="ridges"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={sun} cx=".32" cy=".21" r=".78">
          <stop stopColor="#fff" />
          <stop offset=".28" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".06" />
        </radialGradient>
      </defs>
      <g fill="currentColor">
        {Array.from({ length: 58 }, (_, i) => (
          <circle
            key={i}
            cx={(i * i * 23 + i * 3) % 359}
            cy={(i * 43) % 83}
            r={i % 6 === 0 ? 1.1 : 0.65}
            opacity={0.22 + (i % 5) * 0.13}
          />
        ))}
      </g>
      <g transform={`translate(${x} 41)`}>
        <circle r={variant === 2 ? 37 : 22} fill={`url(#${sun})`} />
        {variant === 0 && <circle r="28" stroke="currentColor" strokeDasharray="1 4" opacity=".62" />}
        {variant === 1 && (
          <>
            <ellipse rx="46" ry="8" stroke="currentColor" transform="rotate(-18)" opacity=".85" />
            <ellipse rx="52" ry="9" stroke="currentColor" transform="rotate(-18)" opacity=".45" />
          </>
        )}
        {variant === 2 && <circle cx="45" cy="-16" r="5" fill={`url(#${sun})`} />}
      </g>
      {Array.from({ length: 16 }, (_, row) => {
        const y = 79 + row * 3.1;
        const path = Array.from({ length: 91 }, (_, i) => {
          const x = i * 4;
          const t = x / 360;
          const note = steps[row] + 1;
          const width = 0.18 + variant * 0.025;
          const offset = [0.58, 0.42, 0.51][variant] - 0.075 * Math.sin(row * 0.54 + variant);
          const peak = Math.exp(-(((t - offset) / width) ** 2));
          const tremor =
            Math.sin(t * (48 + variant * 8) + row * 0.45) +
            Math.sin(t * 81 - row * 0.65) +
            Math.sin(t * 27 + row * 0.28);
          const high = peak * (note ? 30 + 2 * note + Math.abs(tremor) * (variant === 2 ? 4 : 8) : 4);
          return (i === 0 ? "M" : "L") + x + " " + Math.round(y - high);
        }).join("");
        return (
          <g key={row}>
            <path d={path + "V142H0Z"} fill="#0d0e1d" />
            <path
              d={path}
              stroke="currentColor"
              strokeWidth={row % 4 === 0 ? 1.4 : 1}
              opacity={0.42 + row * 0.034}
            />
          </g>
        );
      })}
    </svg>
  );
});

/** Printed artwork follows the sound and the edited pattern. */
export function RecordSleeve({ patch, selected }: { patch: Patch; selected: number }) {
  return (
    <div className={s.record} data-illustration="record" aria-hidden="true">
      <div data-jacket="" className={s.jacket}>
        <small>Phase / 0{selected + 1}</small>
        <Ridges variant={selected} steps={patch.steps} />
        <b>{patch.name}</b>
      </div>
      <div data-sleeve="" className={s.disc}>
        <div className={s.vinyl}>
          <i>
            <b>{patch.name}</b>
            <span>◦</span>
            <Mark />
          </i>
        </div>
      </div>
    </div>
  );
}
