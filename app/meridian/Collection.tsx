"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Comparison from "./Comparison";
import { Columns2, ArrowLeft, ArrowRight, Check, Link2, Sun, Moon, Download } from "lucide-react";
import Watch, { finishes } from "./Watch";
import { Loupe } from "./Studies";
import { Detail, Wrist, Eclipse, Lume, ProfileSketch, skinTones } from "./Drawings";
import { useCollectionMotion } from "./motion";
import styles from "./meridian.module.css";

type FinishContext = { index: number; choose: (index: number) => void; compare: () => void };
const SelectionContext = createContext<FinishContext>({ index: 0, choose: () => {}, compare: () => {} });

export function Collection({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const selected = finishes[index];
  const [comparing, setComparing] = useState(false);
  useCollectionMotion(root, setIndex);

  useEffect(() => {
    function readSelection() {
      const value = new URLSearchParams(location.search).get("dial");
      setIndex(
        Math.max(
          0,
          finishes.findIndex((finish) => finish.id === value),
        ),
      );
    }
    readSelection();
    window.addEventListener("popstate", readSelection);
    return () => window.removeEventListener("popstate", readSelection);
  }, []);

  function choose(next: number) {
    setIndex(next);
    const url = new URL(location.href);
    url.searchParams.set("dial", finishes[next].id);
    window.history.replaceState(null, "", url);
  }

  const colors = {
    "--meridian-glow": selected.glow,
    "--meridian-deep": selected.deep,
    "--meridian-dial": selected.base,
  } as CSSProperties;

  return (
    <SelectionContext.Provider value={{ index, choose, compare: () => setComparing(true) }}>
      <div ref={root} className={styles.route} style={colors}>
        {children}
        {comparing && <Comparison initial={index} choose={choose} close={() => setComparing(false)} />}
      </div>
    </SelectionContext.Provider>
  );
}

export function CompareButton() {
  const { compare } = useContext(SelectionContext);
  return (
    <button type="button" className={styles.compare} onClick={compare} aria-haspopup="dialog">
      <Columns2 size={18} />
      Compare dials
    </button>
  );
}

const menuItems = [
  ["Design", "design"],
  ["Finishes", "finishes"],
  ["Fit guide", "fit"],
  ["Specifications", "specifications"],
];

export function Menu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(id === "movement" || id === "dial" ? "design" : id);
          }
      },
      { rootMargin: "-21% 0px -72% 0px" },
    );
    const parent = trigger.current?.closest("header")?.parentElement;
    parent?.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <nav
      className={styles.navigation}
      aria-label="Méridien"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        className={styles.menuButton}
        aria-label={open ? "Close menu" : "Open menu"}
        ref={trigger}
        aria-expanded={open}
        aria-controls="meridian-menu"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
        <i />
      </button>
      <div className={styles.menuLinks} id="meridian-menu" data-open={open}>
        {menuItems.map(([title, id], i) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={active === id ? "location" : undefined}
            style={{ animationDelay: i * 50 + "ms" }}
            onClick={() => setOpen(false)}
          >
            {title}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function HeroWatch() {
  const [night, setNight] = useState(false);
  const { index, choose } = useContext(SelectionContext);
  const selected = finishes[index];
  return (
    <>
      <div className={styles.portrait} data-night={night} data-finish={selected.id}>
        <Eclipse />
        <div data-watch="">
          <Watch finish={index} objectId="meridian-object" />
          <Lume />
        </div>
      </div>
      <div className={styles.heroSwitcher}>
        <div className={styles.swatches} role="group" aria-label="Dial finishes">
          {finishes.map((item, i) => (
            <button
              key={item.id}
              onClick={() => choose(i)}
              aria-label={item.name}
              aria-pressed={index === i}
              aria-describedby={"tip-" + item.id}
            >
              <span
                style={{
                  background: `linear-gradient(130deg,${item.light} -20%,${item.base} 55%,${item.low})`,
                }}
              />
              <i role="tooltip" id={"tip-" + item.id}>
                {item.label}
              </i>
            </button>
          ))}
        </div>
        <span data-titles="">
          <span key={selected.id} className={styles.reference}>
            {selected.label} <span className={styles.ref}>/ Ref. S38.{selected.ref}</span>
          </span>
        </span>
      </div>
      <fieldset className={styles.lightMode} aria-label="Watch lighting">
        <label>
          <input
            type="radio"
            name="light"
            checked={!night}
            onChange={() => setNight(false)}
            aria-label="Daylight"
          />
          <Sun size={17} aria-hidden="true" /> <span>Day</span>
        </label>
        <label>
          <input
            type="radio"
            name="light"
            checked={night}
            onChange={() => setNight(true)}
            aria-label="Night"
          />
          <Moon size={16} aria-hidden="true" /> <span>Night</span>
        </label>
      </fieldset>
    </>
  );
}

const details = [
  {
    title: "The sunburst",
    crop: "-194 -212 388 340",
    angle: -45,
    note: "Hundreds of lines radiate from the center of the dial. The narrow ridges catch light at different angles, shifting the color between shadow and a soft sheen.",
  },
  {
    title: "The crown",
    crop: "120 -39 260 226",
    angle: -7,
    note: "Small, evenly spaced grooves give the winding crown its grip. A polished collar keeps the silhouette clean where the crown meets the case.",
  },
  {
    title: "The bracelet",
    crop: "-86 198 358 311",
    angle: -43,
    note: "A polished central link sits between two broader satin surfaces. The links step down in width as the bracelet curves away from the case.",
  },
];

export function DialStudy() {
  const [index, setIndex] = useState(0);
  const detail = details[index];
  return (
    <section id="dial" className={styles.study}>
      <Loupe detail={detail} />
      <div className={styles.studyText}>
        <p className={styles.eyebrow}>02 / Under the loupe</p>
        <div
          id="loupe-panel"
          role="tabpanel"
          aria-labelledby={"loupe-tab-" + index}
          aria-live="polite"
          aria-atomic="true"
        >
          <h2 key={index} className={styles.detailName}>
            {detail.title}
          </h2>
          <p className={styles.copy}>{detail.note}</p>
        </div>
        <div
          className={styles.detailTabs}
          role="tablist"
          aria-label="Inspect a detail"
          style={{ "--active": index } as CSSProperties}
        >
          {details.map(({ title }, i) => (
            <button
              key={title}
              id={"loupe-tab-" + i}
              role="tab"
              aria-selected={index === i}
              tabIndex={i === index ? 0 : -1}
              aria-controls="loupe-panel"
              onClick={() => setIndex(i)}
              onKeyDown={(e) => {
                const key = e.key;
                const next =
                  key === "ArrowLeft"
                    ? (i + details.length - 1) % details.length
                    : key === "ArrowRight"
                      ? (i + 1) % details.length
                      : key === "Home"
                        ? 0
                        : key === "End"
                          ? details.length - 1
                          : null;
                if (next === null) return;
                e.preventDefault();
                setIndex(next);
                document.getElementById("loupe-tab-" + next)?.focus();
              }}
            >
              {title.replace("The ", "")}
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button
            aria-label="Previous detail"
            onClick={() => setIndex((index + details.length - 1) % details.length)}
          >
            <ArrowLeft />
          </button>
          <span>0{index + 1} / 03</span>
          <button aria-label="Next detail" onClick={() => setIndex((index + 1) % details.length)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Palette() {
  const { index, choose } = useContext(SelectionContext);
  return (
    <section id="finishes" className={styles.palette}>
      <div className={styles.split}>
        <div>
          <p className={styles.eyebrow}>04 / Finishes</p>
          <h2>
            Choose <em>the dial.</em>
          </h2>
          <fieldset className={styles.choices} aria-label="Choose the dial">
            {finishes.map((item, i) => (
              <label key={item.id}>
                <input
                  type="radio"
                  checked={i === index}
                  name="solstice-finish"
                  value={item.id}
                  onChange={() => choose(i)}
                />
                <span className={styles.rule} data-rule="" />
                <span
                  className={styles.swatch}
                  style={{
                    background: `linear-gradient(145deg,${item.light},${item.base} 50%,${item.low})`,
                  }}
                />
                <span>
                  {item.label}
                  <small>
                    {item.name} <span className={styles.finishCode}> / S38.{item.ref}</span>
                  </small>
                </span>
                <i aria-hidden="true" />
              </label>
            ))}
          </fieldset>
          <CompareButton />
        </div>
        <figure className={styles.profile} key={index}>
          <span className={styles.chapterRing} aria-hidden="true" />
          <Detail label={finishes[index].name + " watch face"} crop="-317 -298 634 596" fit="meet" />
        </figure>
      </div>
    </section>
  );
}

export function FitGuide() {
  const [tone, setTone] = useState(1);
  const [width, setWidth] = useState(55);
  const [entry, setEntry] = useState("55");
  function measure(next: number) {
    setWidth(next);
    setEntry(String(next));
  }
  return (
    <section className={styles.fit} id="fit">
      <div className={styles.split}>
        <figure>
          <Wrist width={width} tone={tone} />
          <fieldset className={styles.tones} aria-label="Skin tone">
            <span aria-hidden="true">Skin tone</span>
            {skinTones.map(({ name, shades }, i) => (
              <label key={name}>
                <input
                  type="radio"
                  name="skin-tone"
                  aria-label={name}
                  checked={tone === i}
                  onChange={() => setTone(i)}
                />
                <span style={{ background: `linear-gradient(145deg,${shades[2]},${shades[3]})` }} />
              </label>
            ))}
          </fieldset>
        </figure>
        <div>
          <p className={styles.eyebrow}>05 / Fit guide</p>
          <h2>
            On your <em>wrist.</em>
          </h2>
          <p className={styles.copy}>
            Measure straight across the top of your wrist. Adjust the width below to see how much space the
            38 mm case would take up.
          </p>
          <div className={styles.measure}>
            <label htmlFor="wrist-width">Wrist width</label>
            <div className={styles.inputWell}>
              <input
                type="number"
                inputMode="numeric"
                aria-label="Wrist width in millimetres"
                min="44"
                max="80"
                step="1"
                value={entry}
                onChange={(event) => {
                  const { value, valueAsNumber } = event.currentTarget;
                  setEntry(value);
                  if (valueAsNumber >= 44 && valueAsNumber <= 80 && Number.isInteger(valueAsNumber))
                    setWidth(valueAsNumber);
                }}
                onFocus={(event) => event.currentTarget.select()}
                onBlur={() => measure(width)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.currentTarget.blur();
                }}
              />
              <span>mm</span>
            </div>
          </div>
          <input
            style={{ "--dial-progress": ((width - 44) / 36) * 100 + "%" } as CSSProperties}
            id="wrist-width"
            type="range"
            min="44"
            max="80"
            step="1"
            value={width}
            aria-label="Wrist width"
            aria-valuetext={width + " millimeters"}
            onChange={(event) => measure(event.currentTarget.valueAsNumber)}
          />
          <div className={styles.rangeScale} aria-hidden="true">
            <span>44 mm</span>
            <span>62 mm</span>
            <span>80 mm</span>
          </div>
          <output className={styles.fitSummary} htmlFor="wrist-width">
            <strong>{Math.round(3800 / width)}%</strong>
            <span>
              Case coverage at {width}&nbsp;mm ({(width / 25.4).toFixed(2)}&nbsp;in).
              <br />
              Illustrative proportions only.
            </span>
          </output>
        </div>
      </div>
    </section>
  );
}

export function Specifications() {
  const { index } = useContext(SelectionContext);
  const [imperial, setImperial] = useState(false);
  const size = (mm: number) => (imperial ? (mm / 25.4).toFixed(2) + " in" : mm + " mm");
  const specifications = [
    ["Case", size(38) + " diameter · " + size(42) + " lug to lug"],
    ["Profile", size(9) + " thick · domed crystal"],
    ["Dial", finishes[index].label + " sunburst · applied gold markers"],
    ["Movement", "Self-winding · central seconds"],
    ["Bracelet", "Three links · tapers to " + size(18)],
    ["Clasp", "Concealed double fold"],
  ];
  return (
    <section id="specifications" className={styles.paper}>
      <div className={styles.split}>
        <div>
          <p className={styles.eyebrow}>06 / Specifications</p>
          <h2>
            The finer <em>details.</em>
          </h2>
          <p className={styles.detail}>
            Proposed dimensions and materials for the Solstice {finishes[index].label}.
          </p>
          <figure className={styles.sideView}>
            <ProfileSketch imperial={imperial} />
          </figure>
          <fieldset className={styles.units} aria-label="Measurement units">
            {["Millimetres", "Inches"].map((unit, i) => (
              <label key={unit}>
                <input
                  type="radio"
                  name="units"
                  onChange={() => setImperial(Boolean(i))}
                  checked={imperial === Boolean(i)}
                />
                {unit}
              </label>
            ))}
          </fieldset>
        </div>
        <dl className={styles.specs}>
          {specifications.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Selection() {
  const { index } = useContext(SelectionContext);
  const [status, setStatus] = useState("");
  const [printing, setPrinting] = useState(false);
  async function save() {
    setPrinting(true);
    setStatus("");
    try {
      const { savePrint } = await import("./Print");
      await savePrint(index);
    } catch {
      setStatus("error");
    } finally {
      setPrinting(false);
    }
  }
  const selected = finishes[index];
  useEffect(() => setStatus(""), [index]);
  useEffect(() => {
    if (status !== "copied") return;
    const reset = window.setTimeout(() => setStatus(""), 3400);
    return () => window.clearTimeout(reset);
  }, [status]);

  async function copy() {
    const link = new URL(location.pathname, location.origin);
    link.searchParams.set("dial", selected.id);
    try {
      await navigator.clipboard.writeText(link.href);
      setStatus("copied");
    } catch {
      setStatus(link.href);
    }
  }
  return (
    <section className={styles.selection} id="selection">
      <span data-border="" className={styles.line} />
      <figure className={styles.lastWatch} data-selection="">
        <Detail label={selected.name + " dial"} crop="-350 -312 700 624" angle={-54} fit="meet" />
      </figure>
      <div className={styles.confirm}>
        <p className={styles.eyebrow}>Your selection</p>
        <h2>
          Solstice <em>{selected.label}</em>
        </h2>
        <p className={styles.detail}>
          Ref. S38.{selected.ref} &nbsp; / &nbsp; {selected.name} &nbsp; / &nbsp; 38 mm
        </p>
        <div className={styles.links}>
          <button className={styles.action} onClick={copy}>
            {status === "copied" ? (
              <>
                <Check size={17} /> Link copied
              </>
            ) : (
              <>
                <Link2 size={17} /> Copy selection link
              </>
            )}
          </button>
          <a href="#finishes" className={styles.textLink}>
            Change finish
          </a>
        </div>
        <button type="button" disabled={printing} className={styles.print} onClick={save}>
          <Download size={16} /> {printing ? "Preparing portrait…" : "Save watch portrait"} <span>PNG</span>
        </button>
        <div role="status">
          {status === "copied" && (
            <p className={styles.toast}>
              <Check size={19} /> {selected.label} selection link copied.
            </p>
          )}
          {status === "error" && (
            <p className={styles.detail}>
              This browser could not save the portrait. Try copying your selection link.
            </p>
          )}
          {status && status !== "copied" && status !== "error" && (
            <>
              <p className={styles.detail}>Copy this link to share the selected finish.</p>
              <input
                type="text"
                readOnly
                value={status}
                aria-label="Selection link"
                onFocus={(event) => event.target.select()}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
