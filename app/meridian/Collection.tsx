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
import { Columns2, ArrowLeft, ArrowRight, Check, Link2, Menu as MenuIcon, X } from "lucide-react";
import Watch, { finishes } from "./Watch";
import { Detail, Wrist, Ephemeris } from "./Drawings";
import { useCollectionMotion } from "./motion";
import styles from "./meridian.module.css";

type FinishContext = { index: number; choose: (index: number) => void; compare: () => void };
const SelectionContext = createContext<FinishContext>({ index: 0, choose: () => {}, compare: () => {} });

export function Collection({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const selected = finishes[index];
  const [comparing, setComparing] = useState(false);
  useCollectionMotion(root);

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
        {open ? <X size={24} /> : <MenuIcon size={24} />}
      </button>
      <div className={styles.menuLinks} id="meridian-menu" data-open={open}>
        {menuItems.map(([title, id]) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={active === id ? "location" : undefined}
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
  const { index, choose } = useContext(SelectionContext);
  const selected = finishes[index];
  return (
    <>
      <div className={styles.portrait}>
        <span data-light="" className={styles.dust} aria-hidden="true" />
        <Ephemeris />
        <div data-watch="">
          <Watch finish={index} objectId="meridian-object" />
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
              title={item.name}
            >
              <span
                style={{
                  background: `linear-gradient(130deg,${item.light} -20%,${item.base} 55%,${item.low})`,
                }}
              />
            </button>
          ))}
        </div>
        <span data-titles="" aria-live="polite">
          {selected.label} <span className={styles.ref}>/ Ref. S38.{selected.ref}</span>
        </span>
      </div>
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
      <div className={styles.macro}>
        <div data-lens="">
          <div key={index} className={styles.closeUp}>
            <Detail label={detail.title} crop={detail.crop} angle={detail.angle} />
          </div>
        </div>
      </div>
      <div className={styles.studyText}>
        <p className={styles.eyebrow}>02 / Under the loupe</p>
        <div aria-live="polite" aria-atomic="true">
          <h2 key={index} className={styles.detailName}>
            {detail.title}
          </h2>
          <p className={styles.copy}>{detail.note}</p>
        </div>
        <div className={styles.detailTabs} role="group" aria-label="Inspect a detail">
          {details.map(({ title }, i) => (
            <button key={title} aria-pressed={i === index} onClick={() => setIndex(i)}>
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
          <div className={styles.choices} role="group" aria-label="Choose the dial">
            {finishes.map((item, i) => (
              <button key={item.id} aria-pressed={index === i} onClick={() => choose(i)}>
                <span className={styles.rule} data-rule="" />
                <span
                  className={styles.swatch}
                  style={{
                    background: `linear-gradient(145deg,${item.light},${item.base} 50%,${item.low})`,
                  }}
                />
                {item.label}
                <span>{item.name}</span>
                {index === i && <Check size={19} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <CompareButton />
        </div>
        <figure className={styles.profile}>
          <Detail label={finishes[index].name + " watch face"} crop="-317 -298 634 596" fit="meet" />
        </figure>
      </div>
    </section>
  );
}

export function FitGuide() {
  const [width, setWidth] = useState(55);
  return (
    <section className={styles.fit} id="fit">
      <div className={styles.split}>
        <figure>
          <Wrist width={width} />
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
            <output htmlFor="wrist-width">{width} mm</output>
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
            onChange={(event) => setWidth(event.currentTarget.valueAsNumber)}
          />
          <div className={styles.rangeScale} aria-hidden="true">
            <span>44 mm</span>
            <span>62 mm</span>
            <span>80 mm</span>
          </div>
          <p className={styles.detail}>
            The case spans {Math.round(3800 / width)}% of this width. The preview illustrates proportions
            only.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Selection() {
  const { index } = useContext(SelectionContext);
  const [status, setStatus] = useState("");
  const selected = finishes[index];
  useEffect(() => setStatus(""), [index]);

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
      <figure className={styles.lastWatch}>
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
        <div role="status">
          {status === "copied" && <p className={styles.detail}>The link opens this dial finish.</p>}
          {status && status !== "copied" && (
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
