"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { MoveHorizontal, RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import { Blueprint, Detail, Gears } from "./Drawings";
import styles from "./meridian.module.css";

export function CaseStudy() {
  const [split, setSplit] = useState(50);
  return (
    <figure className={styles.blueprint}>
      <div className={styles.divider}>
        <Blueprint split={split} />
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
          aria-label="Reveal the finished dial"
          aria-valuetext={split + "% of the finished dial visible"}
        />
      </div>
      <figcaption>
        Finished dial <MoveHorizontal size={18} aria-hidden="true" /> Drawing
      </figcaption>
    </figure>
  );
}

export function GearStudy() {
  const [turns, setTurns] = useState(0);
  return (
    <figure className={styles.gears} style={{ "--turns": turns } as CSSProperties}>
      <Gears />
      <figcaption>
        <span>Gear ratio 3 ∶ 2</span>
        <button type="button" className={styles.wind} onClick={() => setTurns((t) => t + 1)}>
          <RotateCw size={16} /> Turn the wheel
        </button>
      </figcaption>
    </figure>
  );
}

type Study = { title: string; crop: string; angle: number };

export function Loupe({ detail }: { detail: Study }) {
  const [zoom, setZoom] = useState(false);
  const picture = useRef<HTMLDivElement>(null);
  // Work in the scaled illustration's coordinates, so the enlarged pixels
  // remain registered with the source even while the scroll zoom is moving.
  function point(x: number, y: number) {
    const node = picture.current;
    if (!node) return;
    node.style.setProperty("--loupe-x", Math.max(0, Math.min(100, x)) + "%");
    node.style.setProperty("--loupe-y", Math.max(0, Math.min(100, y)) + "%");
  }
  function moveLens(event: PointerEvent<HTMLDivElement>) {
    if (!zoom) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    point(
      ((event.clientX - bounds.left) / bounds.width) * 100,
      ((event.clientY - bounds.top) / bounds.height) * 100,
    );
  }
  return (
    <div className={styles.macro} data-zoom={zoom}>
      <div data-lens="" ref={picture} onPointerMove={moveLens} onPointerDown={moveLens}>
        <div key={detail.title} className={styles.closeUp}>
          <Detail label={detail.title} crop={detail.crop} angle={detail.angle} />
          {zoom && (
            <div className={styles.magnifier} aria-hidden="true">
              <Detail label={detail.title} crop={detail.crop} angle={detail.angle} />
            </div>
          )}
        </div>
      </div>
      <button
        className={styles.loupeControl}
        type="button"
        aria-pressed={zoom}
        aria-description="When active, move the lens with the arrow keys or touch the surface."
        onClick={() => {
          point(50, 50);
          setZoom(!zoom);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setZoom(false);
          if (!zoom || !event.key.startsWith("Arrow")) return;
          event.preventDefault();
          const style = picture.current?.style;
          const x = parseFloat(style?.getPropertyValue("--loupe-x") || "50");
          const y = parseFloat(style?.getPropertyValue("--loupe-y") || "50");
          point(
            x + (event.key === "ArrowRight" ? 6 : event.key === "ArrowLeft" ? -6 : 0),
            y + (event.key === "ArrowDown" ? 6 : event.key === "ArrowUp" ? -6 : 0),
          );
        }}
      >
        {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />} {zoom ? "Close loupe" : "2× loupe"}
      </button>
    </div>
  );
}
