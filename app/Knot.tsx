"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initialView, ribbonRenderer, paintRibbon } from "./ribbon";
import s from "./home.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Knot() {
  const box = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = box.current!;
      const surface = el.querySelector("canvas")!;
      const fallback = el.querySelector<HTMLCanvasElement>("[data-backup]")!;
      const parent = el.closest("section")!;
      const pose = { x: 0, y: 0, scroll: 0, enter: 1, finish: 0, turn: 0 };
      const orbit = el.querySelector<HTMLDivElement>("[data-orbit]")!;
      let frame = 0,
        active = true,
        loaded = false;
      let worker: Worker | undefined;
      let gpu: ReturnType<typeof ribbonRenderer> = null;
      const scale = () =>
        Math.min(1120, Math.ceil(surface.clientWidth * Math.min(2, Math.max(1.45, devicePixelRatio))));
      const reveal = () => {
        if (!loaded) el.dataset.ready = "true";
        loaded = true;
      };
      const draw = () => {
        frame = 0;
        if (!active || document.hidden) return;
        if (gpu) {
          const size = scale();
          if (size && surface.width !== size) surface.width = surface.height = size;
          gpu.draw(
            [
              initialView[0] - pose.y * 0.29 - pose.enter * 0.26 + Math.sin(pose.turn) * 0.21,
              initialView[1] +
                pose.x * 0.32 +
                pose.scroll * 0.57 +
                pose.enter * 0.65 +
                Math.sin(pose.turn * 0.5) * 0.38,
              initialView[2] - 0.4 * pose.scroll + pose.enter * 0.64 + Math.sin(pose.turn) * 0.29,
            ],
            pose.finish,
          );
          reveal();
        } else {
          fallback.style.transform =
            "perspective(900px) rotateX(" +
            -10 * pose.y +
            "deg) rotateY(" +
            12 * pose.x +
            "deg) rotate(" +
            (pose.enter * 31 - 20 * pose.scroll + Math.sin(pose.turn) * 18) +
            "deg)";
        }
        orbit.style.transform =
          "translate3d(" +
          -20 * pose.x +
          "px," +
          -18 * pose.y +
          "px,0) rotate(" +
          (-pose.scroll * 15 + pose.enter * 16 + Math.sin(pose.turn) * 17) +
          "deg)";
      };
      const request = () => {
        if (!frame && active && !document.hidden) frame = requestAnimationFrame(draw);
      };
      function backup() {
        gpu?.dispose();
        gpu = null;
        const size = Math.max(512, scale());
        const put = (data: Uint8ClampedArray) => {
          fallback.width = fallback.height = size;
          const ctx = fallback.getContext("2d");
          if (!ctx) return;
          const pixels = ctx.createImageData(size, size);
          pixels.data.set(data);
          ctx.putImageData(pixels, 0, 0);
          worker?.terminate();
          el.dataset.cpu = "true";
          reveal();
          request();
        };
        try {
          worker = new Worker(new URL("./ribbon.worker.ts", import.meta.url));
          worker.onmessage = (event) => put(event.data);
          worker.onerror = () => put(paintRibbon(size));
          worker.postMessage(size);
        } catch {
          put(paintRibbon(size));
        }
      }
      try {
        gpu = ribbonRenderer(surface);
      } catch {
        gpu = null;
      }
      if (!gpu) backup();
      function lost(event: Event) {
        event.preventDefault();
        backup();
      }
      surface.addEventListener("webglcontextlost", lost);
      // A single pass on arrival. Returning from another section replays
      // the finishes, while a tab switch pauses at the current position.
      const polish = gsap.timeline({ paused: true });
      const metal = (name: string) => {
        parent.dataset.metal = name;
      };
      polish
        .set(pose, { finish: 0, turn: 0 })
        .call(() => metal("sapphire"))
        .to(pose, { finish: 1, duration: 1.04, ease: "sine.inOut", onUpdate: request }, 0.64)
        .call(() => metal("jade"), [], 0.79)
        .to(pose, { finish: 2, duration: 1.1, ease: "sine.inOut", onUpdate: request }, 2.08)
        .call(() => metal("rose-gold"), [], 2.24)
        .to(pose, { finish: 3, duration: 1.16, ease: "sine.inOut", onUpdate: request }, 3.64)
        .call(() => metal("sapphire"), [], 3.79)
        .to(pose, { turn: Math.PI * 2, duration: 4.8, ease: "sine.inOut", onUpdate: request }, 0);
      let replay = true;
      function sync() {
        if (!active || document.hidden) {
          polish.pause();
          return;
        }
        if (replay) {
          replay = false;
          polish.restart();
        } else if (polish.progress() < 1) polish.resume();
        request();
      }
      const visible = new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting;
        if (!active) replay = true;
        sync();
      });
      visible.observe(el);
      const resizer = new ResizeObserver(request);
      resizer.observe(el);
      document.addEventListener("visibilitychange", sync);
      const x = gsap.quickTo(pose, "x", { duration: 0.95, ease: "power3.out", onUpdate: request });
      const y = gsap.quickTo(pose, "y", { duration: 0.95, ease: "power3.out", onUpdate: request });
      function move(e: PointerEvent) {
        if (e.pointerType === "touch") return;
        const r = parent.getBoundingClientRect();
        x(((e.clientX - r.left) / r.width) * 2 - 1);
        y(((e.clientY - r.top) / r.height) * 2 - 1);
      }
      function reset() {
        x(0);
        y(0);
      }
      parent.addEventListener("pointermove", move);
      parent.addEventListener("pointerleave", reset);
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .to(pose, { enter: 0, duration: 1.75, onUpdate: request })
        .from("[data-knot]", { y: 35, scale: 0.82, duration: 1.45 }, 0)
        .from(
          "[data-satellite]",
          { scale: 0.15, opacity: 0, stagger: 0.09, duration: 0.8, ease: "back.out(1.65)" },
          0.12,
        );
      gsap.to(pose, {
        scroll: 1,
        onUpdate: request,
        ease: "none",
        scrollTrigger: { trigger: parent, start: "top top", end: "bottom top", scrub: 0.4 },
      });
      request();
      return () => {
        cancelAnimationFrame(frame);
        gpu?.dispose();
        delete parent.dataset.metal;
        worker?.terminate();
        resizer.disconnect();
        visible.disconnect();
        surface.removeEventListener("webglcontextlost", lost);
        document.removeEventListener("visibilitychange", sync);
        parent.removeEventListener("pointermove", move);
        parent.removeEventListener("pointerleave", reset);
      };
    },
    { scope: box },
  );
  return (
    <div
      className={s.stage}
      ref={box}
      data-illustration="ribbon"
      role="img"
      aria-label="A polished ribbon with three interlocking loops shifts from sapphire to jade to rose gold and back."
    >
      <div className={s.shadow} />
      <div className={s.knot} data-knot="">
        <svg viewBox="0 0 440 440" aria-hidden="true" className={s.fallback}>
          <defs>
            <linearGradient id="silk" x1="10%" y1="2%" x2="75%" y2="90%">
              <stop stopColor="#001591" />
              <stop offset=".35" stopColor="#3354ff" />
              <stop offset=".55" stopColor="#a8ceff" />
              <stop offset=".65" stopColor="#1536ea" />
              <stop offset="1" stopColor="#001063" />
            </linearGradient>
          </defs>
          <path
            d="M185 284C-74 26 337 -64 285 181S-16 490 112 225 561 311 303 317Q234 323 185 284"
            stroke="url(#silk)"
            strokeWidth="75"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <canvas className={s.gpu} />
        <canvas data-backup="" className={s.cpu} />
      </div>
      <div className={s.orbit} data-orbit="">
        <span data-satellite="" className={s.blueBall} />
        <span data-satellite="" className={s.silverBall} />
        <span data-satellite="" className={s.pearl} />
        <svg
          data-satellite=""
          className={s.twinkle}
          width="41"
          height="41"
          viewBox="0 0 40 40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20 0Q21 19 40 20Q21 21 20 40Q19 21 0 20Q19 19 20 0" />
        </svg>
      </div>
    </div>
  );
}
