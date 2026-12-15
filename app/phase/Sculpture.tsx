"use client";

import { useEffect, useId, useRef, useState } from "react";
import { renderMetal } from "./metal";

/** A single render, responsive to size changes and preset selection. */
export default function Sculpture({ variant = 0 }: { variant?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const id = useId();
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let worker: Worker | undefined;
    let timeout: ReturnType<typeof setTimeout>;
    let last = 0;
    let visible = false;
    function refresh() {
      if (!node || !visible || document.hidden) return;
      const side = Math.max(node.clientWidth, node.clientHeight);
      const size = Math.min(1280, Math.ceil((side * Math.max(1.65, devicePixelRatio)) / 64) * 64);
      if (!side || size === last) return;
      last = size;
      worker?.terminate();
      const draw = () => {
        renderMetal(node, size, variant);
        setReady(true);
      };
      if (typeof OffscreenCanvas === "undefined" || typeof Worker === "undefined") {
        draw();
        return;
      }
      try {
        worker = new Worker(new URL("./metal.worker.ts", import.meta.url));
        worker.onmessage = (event: MessageEvent<ImageBitmap>) => {
          const ctx = node.getContext("2d");
          if (!ctx) return;
          node.width = node.height = size;
          ctx.drawImage(event.data, 0, 0);
          event.data.close();
          worker?.terminate();
          setReady(true);
        };
        worker.onerror = () => {
          worker?.terminate();
          draw();
        };
        worker.postMessage({ size, variant });
      } catch {
        draw();
      }
    }
    const resize = new ResizeObserver(() => {
      clearTimeout(timeout);
      timeout = setTimeout(refresh, 120);
    });
    const view = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      },
      { rootMargin: "950px 0px" },
    );
    resize.observe(node);
    view.observe(node);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      worker?.terminate();
      resize.disconnect();
      view.disconnect();
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [variant]);
  return (
    <div
      data-illustration=""
      role="img"
      aria-label="A ring of folded chrome reflecting blue and lavender waves"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        aspectRatio: "1 / 1",
        pointerEvents: "none",
      }}
    >
      {!ready && (
        <svg
          viewBox="0 0 400 400"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x1="0%" y1="0%" x2="60%" y2="100%">
              {["#d3eeff", "#6c84ff", "#1a1b4e", "#d9c4ff", "#6a67ff", "#23234d", "#6368fd", "#dce7ff"].map(
                (c, i) => (
                  <stop key={c} stopColor={c} offset={i / 7} />
                ),
              )}
            </linearGradient>
          </defs>
          <g transform="rotate(-40 200 200)" fill="none" stroke={"url(#" + id + ")"}>
            <ellipse cx="200" cy="200" rx="155" ry="96" strokeWidth="116" />
            {[98, 74, 69, 31, 26, 15, 9].map((w) => (
              <ellipse
                key={w}
                cx="200"
                cy="200"
                rx="155"
                ry="96"
                strokeWidth={w}
                transform={"rotate(" + w * 0.1 + " 200 200)"}
              />
            ))}
          </g>
        </svg>
      )}
      <canvas
        ref={canvas}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  );
}
