"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowRightLeft,
  Copy,
  AudioLines,
  Check,
  Download,
  Expand,
  Menu,
  Play,
  ChevronDown,
  Undo2,
  RotateCcw,
  Square,
  X,
} from "lucide-react";
import { linkedin, personalPortfolio } from "../shared";
import { mini } from "../projects";
import { Synth, notes, patches, renderLoop, type Patch } from "./audio";
import { Horizon, Matrix, Ridges, RecordSleeve } from "./Stage";
import { Beams } from "./Beams";
import { ListeningRoom } from "./ListeningRoom";
import { LiveChrome, LiveSpectrum } from "./Visualizer";
import { Clock, Mark, Orbit, Oscillator, Spectrum, Tape, Dial, PianoRoll } from "./Signals";
import { useStageSequence, useStudioMotion } from "./Motion";
import s from "./phase.module.css";

const shortcuts = "ASDFGHJK";
const descriptions = ["Glass bells", "Bright pulses", "Soft echoes"];
const colors = ["#a8adff", "#83f3ee", "#ffb78e"];
const hues = ["0deg", "-64deg", "135deg"];
function lights(index: number) {
  return { "--accent": colors[index], "--hue": hues[index] } as CSSProperties;
}
const guideLinks = [
  ["Play the keyboard", "#keys"],
  ["Write a loop", "#keys"],
  ["Edit the pattern", "#steps"],
  ["Enter listening room", "dialog"],
  ["Check your notes", "#steps"],
  ["Set the tempo", "#time"],
  ["Export your loop", "#export"],
];
const faq = [
  [
    "How do I play the keyboard?",
    "Tap a note in the keyboard section, or tab to a key and use A, S, D, F, G, H, J and K to play the octave. You can play over a running loop.",
  ],
  [
    "How do I write a melody with the keys?",
    "Turn on Write to loop. Each key replaces one step, starting at step 1. Choose Rest for a gap. Writing stops after sixteen steps or when you turn the switch off. Unplayed steps keep their previous notes. Undo take restores the sequence you started with.",
  ],
  [
    "How does the sequencer work?",
    "Time moves from left to right, one eighth note per column. Select a pitch in any column or switch it off to leave a rest. With keyboard focus in the grid, use the arrow keys to move and Space or Enter to toggle a note. Use Repeat bar 1 to copy the first eight steps to the second bar. Undo restores your previous pattern.",
  ],
  [
    "What happens in the listening room?",
    "Expand the player to watch the sound sculpture and waveform react to your music. The preset and tempo are shared with the studio. Close the room or press Escape to return without stopping the loop.",
  ],
  [
    "Why can’t I hear my loop?",
    "Select Play loop, make sure the grid has at least one active note, and check your device volume and browser tab. This instrument needs a browser with Web Audio support.",
  ],
  [
    "How can I match a beat?",
    "Tap tempo at least twice in time with the beat. Phase averages up to four intervals, from 60 to 160 BPM. Wait two seconds to start a new count. Add swing to delay every other note.",
  ],
  [
    "Where does my music go?",
    "Your edits stay in this tab until you reload or leave the page. Each sound keeps its own edits. Choose one, two or four repeats and download a WAV before leaving to keep your loop as audio.",
  ],
];

type RangeProps = {
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  update: (value: number) => void;
};

function Range({ name, value, unit, min, max, step, update }: RangeProps) {
  return (
    <label className={s.range}>
      <span>
        {name}
        <span>
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={name}
        aria-valuetext={value + unit}
        onChange={(event) => update(event.target.valueAsNumber)}
        style={{ "--fill": ((value - min) * 100) / (max - min) + "%" } as CSSProperties}
      />
    </label>
  );
}

export default function Studio() {
  const scope = useRef<HTMLDivElement>(null);
  const engine = useRef<Synth | null>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [sounds, setSounds] = useState(patches);
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(-1);
  const [take, setTake] = useState<{ before: number[]; count: number; writing: boolean } | null>(null);
  const writing = take?.writing ?? false;
  const [playing, setPlaying] = useState(false);
  const playHere = playing && !listening;
  const [pressed, setPressed] = useState(-1);
  const [cell, setCell] = useState([0, 0]);
  const [beforePattern, setBeforePattern] = useState<number[] | null>(null);
  const [repeats, setRepeats] = useState<1 | 2 | 4>(1);
  const [download, setDownload] = useState<"idle" | "rendering" | "done" | "error">("idle");
  const [audioError, setAudioError] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const patch = sounds[selected];
  const silent = patch.steps.every((v) => v < 0);
  const trigger = () => (engine.current ??= new Synth());

  const { preview, takeControl } = useStageSequence(scope);
  const look = preview ?? selected;
  const onStage = sounds[look];
  useStudioMotion(scope);
  useEffect(() => {
    function stopHidden() {
      if (!document.hidden) return;
      engine.current?.stop();
      setPlaying(false);
      setStep(-1);
    }
    document.addEventListener("visibilitychange", stopHidden);
    return () => {
      document.removeEventListener("visibilitychange", stopHidden);
      clearTimeout(pressTimer.current);
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const header = scope.current?.querySelector("header");
    header?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    const closeOutside = (event: Event) => {
      if (!header?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  useEffect(() => {
    engine.current?.update(patch);
    setDownload((prev) => (prev === "rendering" ? prev : "idle"));
  }, [patch, repeats]);

  // Stop the local session immediately even if the portfolio is still loading.
  function leaveStudio() {
    engine.current?.dispose();
    setStep(-1);
    setPlaying(false);
  }

  function choose(i: number) {
    takeControl();
    if (selected !== i) {
      setTake(null);
      setBeforePattern(null);
    }
    setSelected(i);
  }

  function change(delta: Partial<Patch>) {
    takeControl();
    setSounds((prev) => prev.map((sound, i) => (i === selected ? { ...sound, ...delta } : sound)));
  }

  const toggle = () => toggleSound(patch);
  async function toggleSound(sound: Patch) {
    takeControl();
    setAudioError(false);
    if (playing) {
      trigger().stop();
      setStep(-1);
      setPlaying(false);
      return;
    }
    setPlaying(true);
    try {
      await trigger().start(sound, setStep);
    } catch {
      setAudioError(true);
      setPlaying(false);
    }
  }

  async function note(index: number) {
    takeControl();
    setAudioError(false);
    setPressed(index);
    clearTimeout(pressTimer.current);
    pressTimer.current = setTimeout(() => setPressed(-1), 200);
    try {
      await trigger().preview(index, patch);
    } catch {
      setAudioError(true);
    }
  }

  function playKey(pitch: number) {
    if (pitch !== -1) void note(pitch);
    if (!take?.writing) return;
    setBeforePattern(null);
    const steps = patch.steps.slice();
    steps[take.count] = pitch;
    change({ steps });
    const count = take.count + 1;
    setTake({ ...take, count, writing: count < 16 });
  }

  function setSequence(steps: number[], remember = false) {
    setTake(null);
    setBeforePattern(remember ? patch.steps : null);
    change({ steps });
  }

  function edit(index: number, pitch: number) {
    const steps = patch.steps.slice();
    steps[index] = steps[index] === pitch ? -1 : pitch;
    if (!playing && steps[index] !== -1) void note(pitch);
    setSequence(steps);
    setCell([index, pitch]);
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number, pitch: number) {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const x = (index + (event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0) + 16) % 16;
    const y = (pitch + (event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0) + 8) % 8;
    setCell([x, y]);
    scope.current?.querySelector<HTMLButtonElement>("#step-" + x + "-" + y)?.focus();
  }

  async function save() {
    setDownload("rendering");
    try {
      const blob = await renderLoop(patch, repeats);
      const url = URL.createObjectURL(blob);
      const file = document.createElement("a");
      file.href = url;
      file.download =
        "Phase-" + patch.name + "-" + patch.bpm + "bpm" + (repeats === 1 ? "" : "-" + repeats + "x") + ".wav";
      document.body.appendChild(file);
      file.click();
      file.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setDownload("done");
    } catch {
      setDownload("error");
    }
  }

  const playIcon = playing ? (
    <Square size={15} fill="currentColor" />
  ) : (
    <Play size={16} fill="currentColor" />
  );
  const playLabel = playing ? "Stop" : "Play loop";
  const nav = [
    ["Sounds", "#sounds"],
    ["Studio", "#keys"],
    ["Export", "#export"],
    ["Guide", "#guide"],
  ];

  return (
    <div
      className={s.phase}
      data-playing={playing}
      data-listening={listening}
      ref={scope}
      style={lights(selected)}
    >
      <header
        className={s.header}
        style={lights(look)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <div className={s.bar}>
          <a className={s.brand} href="#intro" onClick={() => setOpen(false)}>
            <Mark />
            Phase
          </a>
          <nav aria-label="Phase" id="phase-nav" className={open ? s.shown : undefined}>
            {nav.map(([name, href]) => (
              <a href={href} key={href} onClick={() => setOpen(false)}>
                {name}
              </a>
            ))}
          </nav>
          <div className={s.headerEnd}>
            {playing && (
              <button type="button" aria-label="Stop" className={s.stop} onClick={toggle}>
                <Matrix steps={patch.steps} step={step} />
                {playIcon}Stop
              </button>
            )}
            <Link className={s.home} href="/" onNavigate={leaveStudio}>
              All sites <ArrowUpRight size={16} />
            </Link>
            <button
              className={s.menu}
              type="button"
              aria-controls="phase-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              ref={menu}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {audioError && (
          <p role="alert" className={s.error}>
            Audio couldn’t start. Check that Web Audio is enabled, then try again.
          </p>
        )}
      </header>

      <main>
        <section id="intro" data-look={look} className={s.hero} style={lights(look)}>
          <div className={s.sky}>
            <Orbit />
          </div>
          <div className={s.scoreLines}>
            <Beams />
          </div>
          <div className={s.heroBox}>
            <div className={s.heroContent}>
              <Horizon />
              <div className={s.pitch}>
                <p className={s.kicker} data-title="">
                  <i>
                    <b />
                    <b />
                    <b />
                    <b />
                    <b />
                  </i>{" "}
                  Browser synthesizer
                </p>
                <h1 data-title="">
                  Sound in
                  <br />
                  <span>motion.</span>
                </h1>
                <p data-title="" className={s.summary}>
                  Play a melody, shape its sound, and export a loop without leaving your browser.
                </p>
                <div className={s.actions}>
                  <button
                    type="button"
                    className={s.primary}
                    onClick={() => {
                      choose(look);
                      void toggleSound(onStage);
                    }}
                    disabled={!playing && silent}
                  >
                    {playIcon}
                    {playing
                      ? "Stop"
                      : silent
                        ? "Loop empty"
                        : onStage === patches[look]
                          ? "Play demo"
                          : "Play loop"}
                  </button>
                  <a href="#keys" className={s.secondary} onClick={() => choose(look)}>
                    Open studio <ArrowDown size={17} />
                  </a>
                </div>
              </div>
              <div className={s.stage}>
                <div className={s.orbit} data-orbit="">
                  <Dial step={step} />
                </div>
                <div className={s.art} data-metal="">
                  <div
                    className={s.ring}
                    style={{
                      transform: "scale(" + (step < 0 ? 1 : 1 + 0.003 * (patch.steps[step] + 1)) + ")",
                    }}
                  >
                    <LiveChrome variant={look} engine={engine} playing={playHere} />
                  </div>
                </div>
              </div>
            </div>
            <div className={s.player}>
              <div className={s.trackLine} aria-hidden="true">
                <i style={{ transform: "scaleX(" + (step < 0 ? 0 : (step + 1) / 16) + ")" }} />
              </div>
              <div className={s.now}>
                <span className={s.small}>
                  {playing ? "Live spectrum" : preview !== null ? "On stage" : "Selected sound"}
                </span>
                <strong key={onStage.name}>
                  {onStage.name}
                  <small>0{look + 1} / 03</small>
                </strong>
              </div>
              <div className={s.tape}>
                <Tape steps={onStage.steps} index={step} />
                <LiveSpectrum engine={engine} playing={playHere} />
              </div>
              <span className={s.bpm}>{onStage.bpm} BPM</span>
              <div className={s.cycle}>
                <button type="button" aria-label="Previous preset" onClick={() => choose((look + 2) % 3)}>
                  <ArrowLeft size={20} />
                </button>
                <button type="button" aria-label="Next preset" onClick={() => choose((look + 1) % 3)}>
                  <ArrowRight size={20} />
                </button>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label="Open listening room"
                  title="Open listening room"
                  className={s.expand}
                  onClick={() => {
                    choose(look);
                    setListening(true);
                  }}
                >
                  <Expand size={18} />
                  <span>Listening room</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className={s.container}>
          <section id="sounds" className={s.bank}>
            <div className={s.sectionTop}>
              <div>
                <span className={s.kicker}>01 / Sounds</span>
                <h2>Pick a starting point.</h2>
              </div>
              <button type="button" className={s.secondary} onClick={toggle} disabled={!playing && silent}>
                {playIcon}
                {playLabel}
              </button>
            </div>
            <div className={s.presets}>
              {sounds.map((sound, i) => (
                <div
                  className={s.preset}
                  key={sound.name}
                  style={{ "--ink": colors[i] } as CSSProperties}
                  data-selected={i === selected}
                >
                  <div className={s.presetHead} aria-hidden="true">
                    <span>0{i + 1}</span>
                    <i />
                    {sound.wave}
                  </div>
                  <div className={s.spectrum} data-spectrum="">
                    <div
                      className={s.spectrumWave}
                      style={{
                        transform:
                          i === selected && playing
                            ? "scaleY(" + (1 + (patch.steps[step] ?? 0) * 0.036) + ")"
                            : undefined,
                      }}
                    >
                      <Ridges variant={i} steps={sound.steps} />
                    </div>
                  </div>
                  <button type="button" aria-pressed={i === selected} onClick={() => choose(i)}>
                    <span>
                      {sound.name}
                      <small>
                        {descriptions[i]} · {sound.bpm} BPM
                      </small>
                    </span>
                    {i === selected ? <Check /> : <ArrowUpRight />}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section id="keys" className={s.instrument}>
            <div className={s.sectionTop}>
              <div>
                <span className={s.kicker}>02 / Keyboard</span>
                <h2>Find your notes.</h2>
              </div>
              <p>
                Tap a key or focus one and play with A through K. Write to loop adds one note or rest per
                step.
              </p>
            </div>
            <div className={s.writeConsole}>
              <button
                className={s.writeSwitch}
                type="button"
                role="switch"
                aria-checked={writing}
                onClick={() =>
                  setTake(
                    writing && take
                      ? { ...take, writing: false }
                      : { before: patch.steps, count: 0, writing: true },
                  )
                }
              >
                <i aria-hidden="true">
                  <span />
                </i>
                Write to loop
              </button>
              <div className={s.writeReadout}>
                <span role="status">
                  {writing && take
                    ? "Next step " + (take.count + 1) + " / 16"
                    : take?.count
                      ? take.count + " / 16 written"
                      : "Play freely"}
                </span>
                <div
                  className={s.writeMeter}
                  role="progressbar"
                  aria-label="Steps written"
                  aria-valuemin={0}
                  aria-valuemax={16}
                  aria-valuenow={take?.count ?? 0}
                >
                  {patch.steps.map((_, i) => (
                    <i
                      key={i}
                      data-filled={i < (take?.count ?? 0)}
                      data-next={writing && i === take?.count}
                    />
                  ))}
                </div>
              </div>
              <div className={s.writeTools}>
                <button
                  type="button"
                  onClick={() => playKey(-1)}
                  disabled={!writing}
                  title="Write one silent step"
                >
                  Rest
                </button>
                <button
                  type="button"
                  disabled={!take?.count}
                  onClick={() => take && setSequence(take.before)}
                >
                  <Undo2 size={15} />
                  Undo take
                </button>
              </div>
            </div>
            <div className={s.keyDisplay}>
              <i />
              {patch.name}
              <div className={s.scoreWindow}>
                <PianoRoll steps={patch.steps} step={step} cursor={writing ? take?.count : undefined} />
              </div>
              {pressed !== -1 ? notes[pressed] : (notes[patch.steps[step]] ?? "C major")}
            </div>
            <div
              className={s.keys}
              data-keyboard=""
              onKeyDown={(e) => {
                if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.key.length !== 1) return;
                const i = shortcuts.indexOf(e.key.toUpperCase());
                if (i >= 0) {
                  e.preventDefault();
                  playKey(i);
                }
              }}
            >
              {notes.map((name, i) => (
                <button
                  data-key=""
                  data-active={pressed === i || patch.steps[step] === i}
                  type="button"
                  key={name}
                  aria-keyshortcuts={shortcuts[i]}
                  onClick={() => playKey(i)}
                >
                  <kbd>{shortcuts[i]}</kbd>
                  <i aria-hidden="true" />
                  <strong>{name}</strong>
                </button>
              ))}
            </div>
          </section>

          <section id="steps" className={s.sequence}>
            <div className={s.sectionTop}>
              <div>
                <span className={s.kicker}>03 / Sequencer</span>
                <h2>Build a loop.</h2>
              </div>
              <p>Choose one note per column. Tap a lit note again to leave a rest.</p>
            </div>
            <div className={s.remix} role="group" aria-label="Pattern tools">
              <div className={s.nudge}>
                <button
                  type="button"
                  disabled={silent}
                  onClick={() => setSequence([...patch.steps.slice(1), patch.steps[0]], true)}
                  aria-label="Shift pattern left"
                  title="Shift pattern left"
                >
                  <ArrowLeft size={17} />
                </button>
                <span>Shift</span>
                <button
                  type="button"
                  disabled={silent}
                  onClick={() => setSequence([patch.steps[15], ...patch.steps.slice(0, 15)], true)}
                  aria-label="Shift pattern right"
                  title="Shift pattern right"
                >
                  <ArrowRight size={17} />
                </button>
              </div>
              <button
                type="button"
                disabled={silent}
                onClick={() => setSequence(patch.steps.slice().reverse(), true)}
              >
                <ArrowRightLeft size={16} /> Reverse
              </button>
              <button
                type="button"
                disabled={silent}
                onClick={() =>
                  setSequence(
                    Array.from({ length: 16 }, (_, i) => patch.steps[i % 8]),
                    true,
                  )
                }
              >
                <Copy size={15} /> Repeat bar 1
              </button>
              <button
                type="button"
                disabled={!beforePattern}
                onClick={() => beforePattern && setSequence(beforePattern)}
              >
                <Undo2 size={16} /> Undo
              </button>
            </div>
            <div
              data-editor=""
              className={s.editor}
              role="group"
              aria-label="Sixteen-step sequencer. Arrow keys move, Space toggles."
            >
              {[0, 8].map((offset) => (
                <div className={s.block} key={offset}>
                  <div className={s.labels}>
                    {notes.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                    <span />
                  </div>
                  {patch.steps.slice(offset, offset + 8).map((val, id) => {
                    const index = id + offset;
                    return (
                      <div key={index} className={s.column} data-current={step === index} data-beat="">
                        {notes.map((name, i) => (
                          <button
                            type="button"
                            id={"step-" + index + "-" + i}
                            aria-label={"Step " + (index + 1) + " " + name}
                            aria-pressed={val === i}
                            key={name}
                            tabIndex={cell[0] === index && cell[1] === i ? 0 : -1}
                            onClick={() => edit(index, i)}
                            onKeyDown={(e) => move(e, index, i)}
                          />
                        ))}
                        <span>{String(index + 1).padStart(2, "0")}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className={s.tools}>
              <button type="button" className={s.primary} onClick={toggle} disabled={!playing && silent}>
                {playIcon}
                {playLabel}
              </button>
              <button
                type="button"
                className={s.clear}
                onClick={() => setSequence(Array(16).fill(-1), true)}
                disabled={silent}
              >
                Clear notes
              </button>
              <button
                type="button"
                className={s.clear}
                onClick={() => {
                  setTake(null);
                  setBeforePattern(null);
                  change(patches[selected]);
                }}
              >
                <RotateCcw size={15} />
                Reset preset
              </button>
            </div>
          </section>

          <div className={s.mixer}>
            <section id="tone">
              <span className={s.kicker}>04 / Tone</span>
              <h2>Shape the sound.</h2>
              <div className={s.diagram}>
                <Oscillator wave={patch.wave} decay={patch.decay} cutoff={patch.cutoff} />
              </div>
              <Waveform value={patch.wave} choose={(wave) => change({ wave })} />
              <Range
                name="Filter cutoff"
                min={200}
                max={8000}
                step={50}
                value={patch.cutoff}
                unit=" Hz"
                update={(cutoff) => change({ cutoff })}
              />
              <Range
                name="Decay"
                min={0.1}
                max={1.5}
                step={0.05}
                value={patch.decay}
                unit=" s"
                update={(decay) => change({ decay })}
              />
            </section>
            <section id="time">
              <span className={s.kicker}>05 / Timing</span>
              <div className={s.tempoHead}>
                <h2>Set the pace.</h2>
                <TapTempo key={patch.name} change={(bpm) => change({ bpm })} />
              </div>
              <div className={s.diagram}>
                {playing && step >= 0 && (
                  <i
                    aria-hidden="true"
                    style={{ left: (4 + 24.5 * (step + (step % 2) * patch.swing)) / 4 + "%" }}
                  />
                )}
                <Clock swing={patch.swing} echo={patch.echo} />
              </div>
              <Range
                name="Tempo"
                min={60}
                max={160}
                step={1}
                value={patch.bpm}
                unit=" BPM"
                update={(bpm) => change({ bpm })}
              />
              <Range
                name="Swing"
                min={0}
                max={50}
                step={1}
                value={Math.round(patch.swing * 100)}
                unit="%"
                update={(v) => change({ swing: v / 100 })}
              />
              <Range
                name="Echo"
                min={0}
                max={70}
                step={1}
                value={Math.round(patch.echo * 100)}
                unit="%"
                update={(v) => change({ echo: v / 100 })}
              />
            </section>
          </div>

          <section id="export" className={s.save} data-save={download}>
            <div className={s.exportLight}>
              <Beams />
            </div>
            <div data-rule="" className={s.rule} />
            <RecordSleeve patch={patch} selected={selected} />
            <div className={s.sectionTop}>
              <div>
                <span className={s.kicker}>06 / Export</span>
                <h2>Keep your loop.</h2>
                <p>
                  {patch.name} · {((480 * repeats) / patch.bpm).toFixed(2)} s · 44.1 kHz · 16-bit stereo
                </p>
                <div role="group" aria-label="Export repeats" className={s.repeats}>
                  Repeats
                  {([1, 2, 4] as const).map((n) => (
                    <button
                      type="button"
                      key={n}
                      disabled={download === "rendering"}
                      aria-pressed={repeats === n}
                      onClick={() => setRepeats(n)}
                    >
                      {n}×
                    </button>
                  ))}
                </div>
              </div>
              <div className={s.actions}>
                <button type="button" className={s.secondary} onClick={toggle} disabled={!playing && silent}>
                  {playIcon}
                  {playLabel}
                </button>
                <button
                  type="button"
                  className={s.primary}
                  onClick={save}
                  disabled={download === "rendering" || silent}
                >
                  <Download size={18} />
                  {download === "rendering" ? "Rendering…" : "Download WAV"}
                </button>
              </div>
            </div>
            <p role="status" className={s.status}>
              {silent
                ? "Add a note in the sequencer to export a loop."
                : download === "error"
                  ? "Export failed. Try a browser with offline Web Audio support."
                  : download === "done"
                    ? "Your WAV file is ready. Check your browser downloads."
                    : ""}
            </p>
          </section>

          <section id="guide" className={s.guide}>
            <div>
              <span className={s.kicker}>07 / Guide</span>
              <h2>Quick notes.</h2>
              <div data-dial="" className={s.guideSignal} aria-hidden="true">
                <Spectrum variant={selected} />
              </div>
            </div>
            <div>
              {faq.map(([q, a], i) => (
                <div key={q} className={s.question}>
                  <div className={s.rule} data-line="" />
                  <details name="phase-guide">
                    <summary>
                      <span className={s.issue} aria-hidden="true">
                        0{i + 1}
                      </span>
                      {q}
                      <ChevronDown size={21} />
                    </summary>
                    <p>{a}</p>
                    {guideLinks[i][1] === "dialog" ? (
                      <button
                        className={s.guideJump}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => {
                          takeControl();
                          setListening(true);
                        }}
                      >
                        {guideLinks[i][0]}
                        <Expand size={14} />
                      </button>
                    ) : (
                      <a className={s.guideJump} href={guideLinks[i][1]}>
                        {guideLinks[i][0]}
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </details>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {listening && (
        <ListeningRoom
          selected={selected}
          patch={patch}
          playing={playing}
          engine={engine}
          index={step}
          error={audioError}
          select={choose}
          toggle={toggle}
          tempo={(bpm) => change({ bpm })}
          exit={() => setListening(false)}
        />
      )}
      <footer className={s.footer}>
        <div className={s.bar}>
          <a className={s.brand} href="#intro">
            <Mark />
            Phase
          </a>
          <p>
            Site by{" "}
            <a href={personalPortfolio} target="_blank" rel="noopener noreferrer">
              Mohd Zaheer Uddin <ArrowUpRight size={13} />
            </a>
          </p>
          <a className={s.contact} href={linkedin} target="_blank" rel="noopener noreferrer">
            Website projects from {mini.price}{" "}
            <span>
              Message on LinkedIn <ArrowUpRight size={15} />
            </span>
          </a>
          <a className={s.back} href="#intro" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </footer>
    </div>
  );
}

function TapTempo({ change }: { change: (bpm: number) => void }) {
  const [readout, setReadout] = useState("");
  const taps = useRef<number[]>([]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function tap() {
    const time = performance.now();
    const recent = taps.current;
    if (time - recent[recent.length - 1] > 1700) recent.length = 0;
    recent.push(time);
    if (recent.length > 5) recent.shift();
    if (recent.length > 1) {
      const bpm = Math.max(60, Math.min(160, Math.round((60000 * (recent.length - 1)) / (time - recent[0]))));
      change(bpm);
      setReadout(bpm + " BPM");
    } else setReadout("Tap again");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setReadout(""), 1700);
  }
  return (
    <button
      type="button"
      aria-label="Tap tempo"
      title="Tap twice or more to set the tempo"
      onClick={tap}
      data-active={!!readout}
    >
      <AudioLines size={16} />
      <span role="status">{readout || "Tap tempo"}</span>
    </button>
  );
}

const waveforms = [
  ["sine", "M1 10Q6 -5 11 10T21 10"],
  ["triangle", "M1 10 6 2 16 18 21 10"],
  ["sawtooth", "M1 17 11 3V17L21 3"],
  ["square", "M1 10V3H11V17H21V10"],
] as const;

function Waveform({ value, choose }: { value: OscillatorType; choose: (wave: OscillatorType) => void }) {
  const selected = waveforms.findIndex(([wave]) => wave === value);
  return (
    <fieldset className={s.wave}>
      <legend>Waveform</legend>
      <div className={s.wavePick} style={{ "--position": selected } as CSSProperties}>
        {waveforms.map(([wave, d]) => (
          <label key={wave}>
            <input
              type="radio"
              name="waveform"
              value={wave}
              checked={wave === value}
              onChange={() => choose(wave)}
            />
            <svg
              viewBox="0 0 22 20"
              width="22"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={d} />
            </svg>
            {wave.charAt(0).toUpperCase() + wave.slice(1)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
