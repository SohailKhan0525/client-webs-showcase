import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Minus, Play, Plus, SkipBack, SkipForward, Square, X } from "lucide-react";
import type { Synth, Patch } from "./audio";
import { LiveChrome } from "./Visualizer";
import { Dial, Mark, Orbit } from "./Signals";
import { Horizon } from "./Stage";
import { Beams } from "./Beams";
import s from "./phase.module.css";

type Player = {
  playing: boolean;
  engine: RefObject<Synth | null>;
};

type RoomProps = Player & {
  selected: number;
  patch: Patch;
  index: number;
  select: (n: number) => void;
  toggle: () => void;
  tempo: (n: number) => void;
  exit: () => void;
  error: boolean;
};

function SignalTrace({ engine, playing }: Player) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = ref.current;
    const c = node?.getContext("2d");
    if (!c || !node || !playing) return;
    const samples = new Float32Array(2048);
    const paint = c.createLinearGradient(0, 0, node.width, 0);
    paint.addColorStop(0, "#94e3ff");
    paint.addColorStop(0.53, "#c4b7ff");
    paint.addColorStop(1, "#d79ef7");
    let next = 0,
      last = -1;
    function draw(t: number) {
      if (!c || !node || document.hidden) return;
      next = requestAnimationFrame(draw);
      if (t - last < 33 || !engine.current?.waveform(samples)) return;
      last = t;
      c.clearRect(0, 0, node.width, node.height);
      let start = 0;
      // Align nearby zero crossings to keep the shape readable as notes change.
      while (start < 420 && !(samples[start] < 0 && samples[start + 1] >= 0)) start++;
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        const weight = k === 0 ? 1 : k === 1 ? 0.62 : 0.38;
        const total = 532;
        for (let i = 0; i <= total; i++) {
          const level = Math.tanh(samples[i * 2 + start + k * 3] * 6.7) * weight;
          const x = (i / total) * node.width;
          const y = node.height * (0.5 + 0.44 * level);
          c.lineTo(x, y);
        }
        c.globalAlpha = k === 0 ? 0.95 : 0.38;
        c.lineWidth = k === 0 ? 2 : 1.5;
        c.strokeStyle = paint;
        c.stroke();
      }
    }
    next = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(next);
  }, [playing, engine]);
  return (
    <canvas
      ref={ref}
      width={1440}
      height={184}
      data-illustration="trace"
      aria-hidden="true"
      className={s.scopeTrace}
    />
  );
}

export function ListeningRoom({
  playing,
  engine,
  selected,
  patch,
  index,
  select,
  toggle,
  tempo,
  exit,
  error,
}: RoomProps) {
  const room = useRef<HTMLDialogElement>(null);
  const silent = patch.steps.every((n) => n < 0);
  // Close while the dialog is still mounted, so native focus restoration can run.
  useLayoutEffect(() => {
    const el = room.current;
    if (!el) return;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-room-dial]", { rotation: -18, scale: 0.86, duration: 1.05 }, 0)
        .from("[data-console]", { y: 22, opacity: 0.35, duration: 0.55 }, 0.05);
    },
    { scope: room },
  );
  return (
    <dialog
      className={s.room}
      ref={room}
      aria-labelledby="room-title"
      onCancel={(e) => {
        e.preventDefault();
        exit();
      }}
    >
      <div className={s.roomNav}>
        <div className={s.brand}>
          <Mark />
          Phase
        </div>
        <h2 id="room-title">Listening room</h2>
        <button className={s.roomClose} type="button" aria-label="Close listening room" onClick={exit}>
          <X size={21} />
        </button>
      </div>
      <section className={s.concert} aria-label="Sound visualization">
        <div className={s.constellation}>
          <Orbit />
        </div>
        <div className={s.silk}>
          <Beams />
        </div>
        <Horizon />
        <SignalTrace playing={playing} engine={engine} />
        <div className={s.roomDial} data-room-dial="">
          <Dial step={index} />
        </div>
        <div className={s.chroma}>
          <LiveChrome engine={engine} variant={selected} playing={playing} />
        </div>
      </section>
      <div className={s.console} data-console="">
        <div>
          <span className={s.small}>
            {playing ? "Now playing" : "Selected sound"} · 0{selected + 1} / 03
          </span>
          <strong>{patch.name}</strong>
        </div>
        <div className={s.transport}>
          <button type="button" aria-label="Previous preset" onClick={() => select((selected + 2) % 3)}>
            <SkipBack size={20} />
          </button>
          <button
            type="button"
            className={s.roomPlay}
            aria-label={playing ? "Stop" : "Play loop"}
            disabled={!playing && silent}
            onClick={toggle}
          >
            {playing ? <Square size={19} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
          </button>
          <button type="button" aria-label="Next preset" onClick={() => select((selected + 1) % 3)}>
            <SkipForward size={20} />
          </button>
        </div>
        <div className={s.roomTempo}>
          <button
            type="button"
            aria-label="Decrease tempo"
            disabled={patch.bpm <= 60}
            onClick={() => tempo(patch.bpm - 1)}
          >
            <Minus size={15} />
          </button>
          <output>{patch.bpm} BPM</output>
          <button
            type="button"
            aria-label="Increase tempo"
            disabled={patch.bpm >= 160}
            onClick={() => tempo(patch.bpm + 1)}
          >
            <Plus size={15} />
          </button>
        </div>
        {(error || silent) && (
          <p className={s.roomMessage} role="status">
            {error
              ? "Audio unavailable. Check your browser settings."
              : "This loop is empty. Pick another sound or add notes in the studio."}
          </p>
        )}
      </div>
    </dialog>
  );
}
