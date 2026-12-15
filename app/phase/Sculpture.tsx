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
      aria-label="A ring of folded chrome reflecting the stage lights"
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
          <g fill="none" stroke={"url(#" + id + ")"} strokeLinejoin="round">
            {[104, 88, 70, 47, 25, 9].map((w) => (
              <path
                key={w}
                strokeWidth={w}
                transform={"rotate(" + w * 0.075 + " 200 200)"}
                d={
                  [
                    "M60 240 C60 140 215 44 290 71 C434 134 189 394 92 310 Q60 290 60 240Z",
                    "M105 148 Q204 86 262 76 Q316 69 316 131 L324 275 Q328 315 285 320 L111 300 Q31 270 105 148Z",
                    "M162 108 Q201 13 241 106 Q255 148 304 150 Q389 160 314 228 Q283 247 295 300 Q313 372 232 323 Q201 295 157 326 Q84 370 105 282 Q120 244 75 208 Q18 142 103 145 Q152 149 162 108Z",
                  ][variant]
                }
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
