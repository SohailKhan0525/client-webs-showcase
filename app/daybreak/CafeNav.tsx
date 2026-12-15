"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import style from "./daybreak.module.css";

const links = [
  ["menu", "Menu"],
  ["match", "Find my drink"],
  ["special", "House special"],
  ["bakery", "Bakery"],
  ["roast", "House blend"],
  ["brew", "Brew guide"],
  ["questions", "Coffee Q&A"],
] as const;

export default function CafeNav() {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!host.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  return (
    <nav
      aria-label="Daybreak"
      ref={host}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        className={style.menuTrigger}
        type="button"
        aria-expanded={open}
        aria-controls="cafe-sections"
        aria-label={open ? "Close café navigation" : "Open café navigation"}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
        <i />
      </button>
      <div className={style.menuList} id="cafe-sections">
        {links.map(([id, label], i) => (
          <a
            key={id}
            href={"#" + id}
            style={{ "--delay": i * 34 + "ms" } as CSSProperties}
            onClick={() => setOpen(false)}
          >
            {label} <ArrowDownRight size={17} aria-hidden />
          </a>
        ))}
      </div>
    </nav>
  );
}
