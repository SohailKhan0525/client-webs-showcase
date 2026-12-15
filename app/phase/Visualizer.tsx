"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { initChrome } from "./chrome";
import type { Synth } from "./audio";
import Sculpture from "./Sculpture";

type Source = { playing: boolean; engine: RefObject<Synth | null> };

export function LiveChrome({ variant, engine, playing }: Source & { variant: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const initial = useRef(variant);
  const [gpu, setGPU] = useState(false);
  const update = useRef<(preset: number, active: boolean) => void>(() => {});
  useEffect(() => {
    const node = canvas.current;
    const stage = node?.closest("section");
    if (!node || !stage) return;
    const renderer = initChrome(node);
    if (!renderer) return;
    const bins = new Uint8Array(1024);
    let visible = false,
      playing = false,
      lost = false;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      profile = initial.current,
      target = initial.current,
      startProfile = initial.current,
      morphStart = 0;
    let frame = 0,
      last = 0,
      lastMove = 0,
      phase = 0,
      level = 0,
      firstFrame = 0;
    let maxSize = 1024,
      slowFrames = 0;
    let size = 0;
    function draw(t: number) {
      frame = 0;
      if (!node || !renderer || !visible || lost || document.hidden) return;
      if (t - last < 28) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const dt = Math.min(0.12, (t - last) / 1000);
      if (last && t - last > 66 && t - last < 500 && ++slowFrames >= 4) maxSize = 672;
      const k = 1 - Math.exp(-dt * 7.6);
      x += (targetX - x) * k;
      y += (targetY - y) * k;
      const progress = Math.min(1, Math.max(0, (t - morphStart) / 930));
      const eased = progress * progress * (3 - 2 * progress);
      profile = startProfile + (target - startProfile) * eased;
      let energy = 0;
      if (playing && engine.current?.read(bins)) {
        for (let i = 1; i < 33; i++) energy += bins[i] / (32 * 168);
      }
      level += (Math.min(energy * 1.6, 1) - level) * (1 - Math.exp(-dt * 16));
      firstFrame ||= t;
      const reveal = Math.min((t - firstFrame) / 1000, 1.5);
      if (playing) phase += dt * (0.65 + level * 1.7);
      const entrance = 1.4 * (1.5 * reveal - 0.5 * reveal * reveal);
      renderer.paint(Math.min(size, maxSize), phase + entrance, level, profile, x, y);
      if (!last) setGPU(true);
      last = t;
      if (
        playing ||
        reveal < 1.5 ||
        t - lastMove < 900 ||
        level > 0.002 ||
        Math.abs(target - profile) > 0.001
      )
        frame = requestAnimationFrame(draw);
    }
    function queue() {
      if (!frame && visible && !lost && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function resize() {
      if (!node) return;
      size = Math.ceil(
        Math.min(node.clientWidth, node.clientHeight) * Math.min(devicePixelRatio * 1.25, 2),
      );
      if (size) queue();
    }
    function aim(e?: PointerEvent) {
      if (!node || !visible || e?.pointerType === "touch") return;
      const r = node.getBoundingClientRect();
      targetX = e ? Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)) : 0;
      targetY = e ? Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) : 0;
      lastMove = performance.now();
      queue();
    }
    const home = () => aim();
    function onLoss() {
      lost = true;
      setGPU(false);
    }
    const view = new IntersectionObserver(([v]) => {
      visible = v.isIntersecting;
      resize();
    });
    const bounds = new ResizeObserver(resize);
    view.observe(node);
    bounds.observe(node);
    update.current = (preset, active) => {
      if (target !== preset) {
        startProfile = profile;
        target = preset;
        morphStart = performance.now();
      }
      playing = active;
      queue();
    };
    stage.addEventListener("pointermove", aim);
    stage.addEventListener("pointerleave", home);
    document.addEventListener("visibilitychange", queue);
    node.addEventListener("webglcontextlost", onLoss);
    return () => {
      update.current = () => {};
      stage.removeEventListener("pointermove", aim);
      stage.removeEventListener("pointerleave", home);
      document.removeEventListener("visibilitychange", queue);
      node.removeEventListener("webglcontextlost", onLoss);
      view.disconnect();
      bounds.disconnect();
      cancelAnimationFrame(frame);
      renderer.dispose();
    };
  }, [engine]);
  useEffect(() => update.current(variant, playing), [variant, playing]);
  return (
    <div
      data-illustration="sound-metal"
      style={{ width: "100%", height: "100%", position: "relative", pointerEvents: "none" }}
    >
      {!gpu && <Sculpture variant={variant} />}
      <canvas
        ref={canvas}
        aria-label="Reflective ring rippling to the sound of the synthesizer"
        aria-hidden={!gpu}
        role="img"
        style={{
          position: "absolute",
          inset: "-10%",
          objectFit: "contain",
          width: "120%",
          height: "120%",
          visibility: gpu ? "visible" : "hidden",
        }}
      />
    </div>
  );
}

/** Frequency bins from the master bus, emphasizing the instrument's two octaves. */
export function LiveSpectrum({ engine, playing }: Source) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx || !playing) return;
    const bins = new Uint8Array(1024);
    let frame = 0,
      visible = false,
      prev = 0;
    function draw(t: number) {
      if (!node || !ctx || !visible || document.hidden) return;
      frame = requestAnimationFrame(draw);
      if (t - prev < 26 || !engine.current?.read(bins)) return;
      prev = t;
      const w = node.width,
        h = node.height;
      const color = ctx.createLinearGradient(0, 0, w, 0);
      color.addColorStop(0, "#95e4fc");
      color.addColorStop(0.5, "#e8e5ff");
      color.addColorStop(1, "#bda3ff");
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (let i = 0; i < 112; i++) {
        const f = 3 + i * 0.34 + (i / 112) ** 4 * 112;
        const j = Math.floor(f),
          strength = (bins[j] + (f - j) * (bins[j + 1] - bins[j])) / 255;
        const length = 4 + strength ** 1.9 * (h - 4);
        const x = (i * w) / 112;
        ctx.fillRect(x, (h - length) * 0.5, w / 220, length);
      }
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    view.observe(node);
    return () => {
      view.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, engine]);
  return <canvas width={1120} height={94} aria-hidden="true" data-illustration="frequency" ref={canvas} />;
}
