"use client";

import { createContext, useContext, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Menu, X, LayoutGrid, List, ArrowDownRight } from "lucide-react";
import { LinkedIcon, Logo } from "./Brand";
import { linkedin } from "./shared";
import { projects } from "./projects";
import s from "./home.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const nav = ["Work", "Services", "Process", "Pricing", "FAQ"];

const finishes = ["Sapphire", "Jade", "Rose gold"] as const;
const Studio = createContext({ finish: 0, change: (_: number) => {} });

export function FinishPicker() {
  const { finish, change } = useContext(Studio);
  return (
    <div className={s.finishes} role="group" aria-label="Choose a colour finish">
      {finishes.map((name, i) => (
        <button
          type="button"
          key={name}
          aria-label={name}
          title={name}
          aria-pressed={i === finish}
          onClick={() => change(i)}
        >
          <span />
        </button>
      ))}
      <span aria-live="polite">{finishes[finish]}</span>
    </div>
  );
}

function slideTo(link: HTMLElement) {
  const menu = link.parentElement!;
  menu.style.setProperty("--left", link.offsetLeft + "px");
  menu.style.setProperty("--width", link.offsetWidth + "px");
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className={s.header}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className={s.frame}>
        <Logo />
        <button
          className={s.menu}
          ref={toggle}
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? s.open : ""}>
          {nav.map((label) => (
            <a
              href={"#" + label.toLowerCase()}
              key={label}
              onPointerEnter={(e) => slideTo(e.currentTarget)}
              onFocus={(e) => slideTo(e.currentTarget)}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className={s.button}
          href={linkedin}
          rel="noopener noreferrer"
          target="_blank"
          onClick={() => setOpen(false)}
          aria-label="Let's talk on LinkedIn (opens in a new tab)"
        >
          <LinkedIcon />
          Let’s talk
          <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}

export function Gallery({ children }: { children: ReactNode }) {
  const [list, setList] = useState(false);
  const display = useRef<HTMLDivElement>(null);
  function switchTo(next: boolean) {
    if (list === next) return;
    setList(next);
    const cards = display.current?.querySelectorAll("article");
    cards?.forEach((card, i) =>
      card.animate(
        [
          { opacity: 0.4, transform: "translateY(12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 360, delay: i * 55, easing: "ease-out" },
      ),
    );
  }
  return (
    <section id="work" aria-labelledby="work-title" className={s.frame + " " + s.work}>
      <div className={s.workHeader}>
        <h2 id="work-title">
          Selected work<sup>03</sup>
        </h2>
        <div className={s.views} data-list={list} role="group" aria-label="Project layout">
          <button
            aria-pressed={!list}
            onClick={() => switchTo(false)}
            aria-label="Grid view"
            title="Grid view"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            aria-pressed={list}
            onClick={() => switchTo(true)}
            aria-label="List view"
            title="List view"
          >
            <List size={20} />
          </button>
        </div>
      </div>
      <div ref={display} className={s.posters} data-view={list ? "list" : "grid"}>
        {children}
      </div>
    </section>
  );
}

export function Budget() {
  const [index, setIndex] = useState(0);
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");
  const [custom, setCustom] = useState<string | null>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const text =
    custom ??
    "Hi Zaheer, I’m interested in " +
      projects[index].idea +
      (topic.trim() ? " for " + topic.trim().replace(/[.?!]+$/, "") : "") +
      `. I saw your ${projects[index].tier} package starts at ${projects[index].price}. Could we discuss what’s included and the timeline here on LinkedIn?`;
  function change(i: number) {
    setIndex(i);
    setStatus("");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied. Paste it into a LinkedIn message.");
    } catch {
      output.current?.focus();
      output.current?.select();
      setStatus("Select and copy the text above, then paste it into LinkedIn.");
    }
  }

  return (
    <>
      <section id="pricing" className={s.block}>
        <div className={s.frame}>
          <div className={s.sectionTop}>
            <h2>
              Website <em>pricing.</em>
            </h2>
            <p>
              One-time website prices in Indian rupees. We’ll agree on the full cost and scope by text
              before I start.
            </p>
          </div>
          <div className={s.rates}>
            {projects.map((p, i) => (
              <div className={s.rate} data-light="" key={p.slug}>
                <div className={s.rule} data-line="" />
                <h3>
                  <span className={s.level} aria-hidden="true">
                    {[0, 1, 2].map((n) => (
                      <i key={n} style={{ opacity: n <= i ? 1 : 0.28 }} />
                    ))}
                  </span>
                  {p.tier}
                </h3>
                <div className={s.amount} data-price="">
                  <small>From </small>
                  {p.price}
                </div>
                <p>{p.scope}</p>
                <ul>
                  {p.includes.map((feature) => (
                    <li key={feature}>
                      <Check size={17} strokeWidth={2.3} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#brief"
                  onClick={() => change(i)}
                  className={s.pick}
                  aria-label={"Start a brief for the " + p.tier + " website"}
                >
                  Start a brief <ArrowDownRight size={18} />
                </a>
                <a className={s.smallLink} href={`/${p.slug}`}>
                  See {p.name} concept <ArrowUpRight size={15} />
                </a>
              </div>
            ))}
          </div>
          <p className={s.note}>
            The demos show design possibilities. I quote extra features separately. Domain names, hosting
            and paid services cost extra.
          </p>
        </div>
      </section>
      <section id="brief" className={s.brief}>
        <div className={s.frame}>
          <div>
            <h2>
              Start a <em>project.</em>
            </h2>
            <p>
              Choose a package and tell me about your business. Copy your draft and paste it into a LinkedIn
              message.
            </p>
            <label htmlFor="level">Website package</label>
            <select id="level" value={index} onChange={(e) => change(+e.target.value)}>
              {projects.map((p, i) => (
                <option key={p.slug} value={i}>
                  {p.tier} · From {p.price}
                </option>
              ))}
            </select>
            <label htmlFor="business">
              Your business <span>(optional)</span>
            </label>
            <input
              id="business"
              value={topic}
              placeholder="e.g. my architecture studio"
              maxLength={110}
              onChange={(e) => {
                setTopic(e.target.value);
                setStatus("");
              }}
            />
          </div>
          <div className={s.message}>
            <div className={s.to}>
              <LinkedIcon />
              To Mohd Zaheer Uddin
              {custom !== null && (
                <button
                  className={s.regenerate}
                  type="button"
                  onClick={() => {
                    setCustom(null);
                    setStatus("");
                  }}
                >
                  Use suggestion
                </button>
              )}
            </div>
            <div className={s.rule} data-line="" />
            <textarea
              ref={output}
              aria-label="Edit your message"
              value={text}
              maxLength={1200}
              onChange={(e) => {
                setStatus("");
                setCustom(e.target.value);
              }}
            />
            <div className={s.actions}>
              <button className={s.button} onClick={copy} disabled={!text.trim()}>
                {status.startsWith("Copied") ? <Check size={18} /> : <Copy size={18} />}Copy message
              </button>
              <a className={s.smallLink} target="_blank" rel="noopener noreferrer" href={linkedin}>
                Open LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>
            <span role="status" className={s.status}>
              {status ||
                (custom !== null
                  ? "Your edits are kept until you choose the suggested text."
                  : "You can edit this draft. Nothing is sent automatically.")}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

function reflect(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType === "touch") return;
  const surface = (e.target as Element).closest<HTMLElement>("[data-light]");
  if (!surface) return;
  const rect = surface.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  surface.style.setProperty("--px", 100 * x + "%");
  surface.style.setProperty("--py", 100 * y + "%");
  if (surface.hasAttribute("data-poster")) {
    surface.style.setProperty("--rx", (0.5 - y) * 10 + "deg");
    surface.style.setProperty("--ry", (x - 0.5) * 11 + "deg");
  }
}

export function Choreography({ children }: { children: ReactNode }) {
  const [finish, change] = useState(0);
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ large: "(min-width: 761px)", small: "(max-width: 760px)" }, ({ conditions }) => {
        const small = conditions?.small;
        const enter = (trigger: string) => ({
          trigger,
          start: "top 88%",
          toggleActions: "play none none none",
        });
        const scrub = (trigger: string, end: string) => ({ trigger, start: "top 90%", end, scrub: true });
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("#intro [data-enter]", { y: small ? 14 : 26, opacity: 0.85, duration: 0.82, stagger: 0.08 })
          .from("#intro [data-stroke]", { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.84 }, 0.32)
          .from("#intro [data-wind]", { xPercent: 7, opacity: 0.1, duration: 1.6 }, 0);
        gsap.from("#work article", {
          y: 28,
          rotation: 1.6,
          scale: 0.98,
          duration: 0.82,
          stagger: 0.085,
          ease: "power3.out",
          scrollTrigger: enter("#work"),
        });
        gsap
          .timeline({ scrollTrigger: enter("#services") })
          .from("#services [data-draft]", {
            strokeDasharray: 1,
            strokeDashoffset: 1,
            duration: 0.9,
            stagger: 0.12,
          })
          .from(
            "#services [data-symbol]",
            {
              scale: 0.55,
              transformOrigin: "50% 50%",
              rotation: -23,
              stagger: 0.13,
              ease: "back.out(1.7)",
              duration: 0.65,
            },
            0.22,
          );
        gsap
          .timeline({ scrollTrigger: scrub("#process", "top 18%") })
          .from("#process [data-route]", {
            strokeDasharray: 1,
            strokeDashoffset: 1,
            ease: "none",
            duration: 1,
          })
          .from("#process [data-plane]", { x: -75, y: 44, rotate: 18, opacity: 0.3, duration: 1 }, 0)
          .from(
            "#process [data-line]",
            { [small ? "scaleY" : "scaleX"]: 0, transformOrigin: "top left", ease: "none", duration: 0.85 },
            0.15,
          );
        gsap
          .timeline({ scrollTrigger: enter("#pricing") })
          .from("#pricing [data-line]", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.62,
            stagger: 0.1,
            ease: "power2.out",
          })
          .from("#pricing [data-price]", { y: 14, duration: 0.65, stagger: 0.1, ease: "power3.out" }, 0.12);
        gsap.from("#brief [data-line]", {
          scaleX: 0,
          transformOrigin: "left",
          ease: "none",
          scrollTrigger: scrub("#brief", "top 52%"),
        });
        gsap.from("#faq [data-cross]", {
          rotate: -90,
          duration: 0.46,
          stagger: 0.07,
          scrollTrigger: enter("#faq"),
        });
        gsap.from("#contact [data-stroke]", {
          strokeDasharray: 1,
          strokeDashoffset: 1,
          duration: 0.8,
          scrollTrigger: enter("#contact"),
        });
      });
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      if (scope.current) resize.observe(scope.current);
      return () => {
        resize.disconnect();
        media.revert();
      };
    },
    { scope },
  );
  return (
    <Studio.Provider value={{ finish, change }}>
      <div className={s.site} id="top" ref={scope} data-finish={finish} onPointerMove={reflect}>
        {children}
      </div>
    </Studio.Provider>
  );
}
