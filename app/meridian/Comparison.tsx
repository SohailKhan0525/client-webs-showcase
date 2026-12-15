"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight, ChevronDown, X } from "lucide-react";
import Watch, { finishes } from "./Watch";
import styles from "./comparison.module.css";

function PairSelector({
  side,
  index,
  select,
}: {
  side: string;
  index: number;
  select: (index: number) => void;
}) {
  return (
    <label className={styles.dropdown}>
      <span
        style={{
          background: `linear-gradient(145deg,${finishes[index].light},${finishes[index].base} 55%,${finishes[index].low})`,
        }}
      />
      <select
        aria-label={side + " dial"}
        value={index}
        onChange={(e) => select(Number(e.currentTarget.value))}
      >
        {finishes.map((finish, i) => (
          <option key={finish.id} value={i}>
            {finish.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" size={16} />
    </label>
  );
}

const Sides = memo(function Sides({ left, right }: { left: number; right: number }) {
  return (
    <div className={styles.faces} aria-hidden="true">
      {[left, right].map((i, side) => (
        <div
          className={styles.finish}
          key={side}
          style={{
            background: `radial-gradient(ellipse at center,${finishes[i].glow}, ${finishes[i].deep} 82%)`,
          }}
        >
          <Watch finish={i} angle={0} />
        </div>
      ))}
    </div>
  );
});

function Divider({ left, right }: { left: number; right: number }) {
  const [split, setSplit] = useState(50);
  const label = finishes[left].label + " and " + finishes[right].label;
  // Keep the control separate from the vector artwork. A native slider supports
  // arrow keys, Home/End, touch drag and point-and-click across the whole face.
  return (
    <div className={styles.glass} style={{ "--split": split + "%" } as CSSProperties}>
      <Sides left={left} right={right} />
      <div className={styles.needle} aria-hidden="true">
        <span>
          <ChevronsLeftRight size={22} />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="1"
        value={split}
        aria-label={"Compare " + label}
        aria-valuetext={
          split + "% " + finishes[left].name + ", " + (100 - split) + "% " + finishes[right].name
        }
        onChange={(e) => setSplit(e.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

export default function Comparison({
  initial,
  close,
  choose,
}: {
  initial: number;
  close: () => void;
  choose: (index: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [[left, right], setPair] = useState([initial, (initial + 1) % finishes.length]);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function dismiss() {
    ref.current?.close();
    close();
  }
  function apply(i: number) {
    choose(i);
    dismiss();
  }
  return (
    <dialog
      ref={ref}
      className={styles.modal}
      onCancel={dismiss}
      aria-labelledby="dial-title"
      aria-describedby="dial-hint"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className={styles.content}>
        <button className={styles.close} aria-label="Close comparison" onClick={dismiss}>
          <X size={21} />
        </button>
        <p className={styles.eyebrow}>Solstice &nbsp; / &nbsp; 38 mm</p>
        <h2 id="dial-title">
          Compare <em>dials.</em>
        </h2>
        <p id="dial-hint">Pick two finishes. Drag across the watch or use the arrow keys.</p>
        <div className={styles.selectors}>
          <PairSelector side="Left" index={left} select={(i) => setPair([i, i === right ? left : right])} />
          <PairSelector
            side="Right"
            index={right}
            select={(i) => setPair([i === left ? right : left, i])}
          />
        </div>
        <Divider left={left} right={right} />
        <div className={styles.actions}>
          {[left, right].map((i) => (
            <button key={i} onClick={() => apply(i)}>
              Choose {finishes[i].label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
