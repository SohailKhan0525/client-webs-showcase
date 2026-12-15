"use client";

import { Children, useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  Copy,
  ArrowLeft,
  ArrowRight,
  GalleryHorizontalEnd,
  Plus,
  LayoutGrid,
  List,
  ArrowDownRight,
} from "lucide-react";
import { LinkedIcon, Logo } from "./Brand";
import { linkedin } from "./shared";
import { projects } from "./projects";
import s from "./home.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const nav = ["Work", "Services", "Process", "Pricing", "FAQ"];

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
          <i />
          <i />
          <i />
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
              {label} <ArrowUpRight aria-hidden size={17} />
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

const layouts = [
  { value: "grid", label: "Grid view", Icon: LayoutGrid },
  { value: "ring", label: "Carousel view", Icon: GalleryHorizontalEnd },
  { value: "list", label: "List view", Icon: List },
] as const;
type Layout = (typeof layouts)[number]["value"];

export function Gallery({ children }: { children: ReactNode }) {
  const [view, setView] = useState<Layout>("grid");
  const [front, setFront] = useState(0);
  const origin = useRef<[number, number] | null>(null);
  const display = useRef<HTMLDivElement>(null);
  const ring = view === "ring";
  const cards = Children.toArray(children);
  const count = cards.length;
  function turn(offset: number) {
    setFront((current) => (current + count + offset) % count);
  }
  function switchTo(next: Layout) {
    if (view === next) return;
    setView(next);
    display.current?.querySelectorAll("article").forEach((article, i) => {
      article.animate([{ transform: "translateY(14px) scale(.98)" }, { transform: "none" }], {
        duration: 450,
        delay: i * 45,
        easing: "cubic-bezier(.2,.76,.24,1)",
      });
    });
  }
  return (
    <section id="work" aria-labelledby="work-title" className={s.frame + " " + s.work}>
      <div className={s.workHeader}>
        <h2 id="work-title">
          Selected <em>work.</em>
          <sup>03</sup>
        </h2>
        <div className={s.views} data-layout={view} role="group" aria-label="Project layout">
          {layouts.map(({ value, label, Icon }) => (
            <button
              key={value}
              aria-pressed={view === value}
              onClick={() => switchTo(value)}
              onKeyDown={(e) => {
                if (ring && value === "ring" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
                  e.preventDefault();
                  turn(e.key === "ArrowLeft" ? -1 : 1);
                }
              }}
              aria-label={label}
              title={label}
            >
              <Icon size={value === "grid" ? 18 : 20} />
            </button>
          ))}
        </div>
      </div>
      <div
        onKeyDown={(e) => {
          if (!ring || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
          e.preventDefault();
          const step = e.key === "ArrowLeft" ? -1 : 1;
          if ((e.target as Element).closest("article")) {
            display.current
              ?.querySelectorAll<HTMLAnchorElement>("article a")
              .item((front + count + step) % count)
              ?.focus({ preventScroll: true });
          } else turn(step);
        }}
      >
        <div
          ref={display}
          className={s.posters}
          data-view={view}
          data-front={front}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            origin.current = ring && e.touches.length === 1 ? [touch.clientX, touch.clientY] : null;
          }}
          onTouchCancel={() => {
            origin.current = null;
          }}
          onTouchEnd={(e) => {
            if (!origin.current || !ring) return;
            const [x, y] = origin.current;
            origin.current = null;
            const dx = e.changedTouches[0].clientX - x;
            if (Math.abs(dx) > Math.max(40, Math.abs(e.changedTouches[0].clientY - y) * 1.4))
              turn(dx < 0 ? 1 : -1);
          }}
        >
          {cards.map((card, i) => (
            <div
              className={s.slot}
              key={projects[i].slug}
              data-place={(i + count - front) % count}
              onFocusCapture={(e) => {
                if (ring && e.target.matches(":focus-visible")) setFront(i);
              }}
            >
              {card}
            </div>
          ))}
        </div>
        {ring && (
          <div className={s.controls}>
            <button aria-label="Previous project" onClick={() => turn(-1)}>
              <ArrowLeft size={18} />
            </button>
            <span aria-live="polite">
              <b>
                {front + 1} / {count}
              </b>{" "}
              {projects[front].name}
            </span>
            <button aria-label="Next project" onClick={() => turn(1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

const filters = ["All", "Pricing", "Process", "Launch"] as const;
type Question = readonly [Exclude<(typeof filters)[number], "All">, string, string];
export function Questions({ questions }: { questions: readonly Question[] }) {
  const [group, setGroup] = useState(0);
  return (
    <section id="faq" className={s.faq + " " + s.block}>
      <div className={s.frame}>
        <div>
          <h2>
            Common <em>questions.</em>
          </h2>
          <div className={s.filters} role="group" aria-label="Filter questions" data-group={group}>
            {filters.map((filter, i) => (
              <button key={filter} aria-pressed={group === i} onClick={() => setGroup(i)}>
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div>
          {questions.map(([topic, q, a]) => (
            <details key={q} name="answers" hidden={group !== 0 && topic !== filters[group]}>
              <summary>
                {q}
                <span data-cross="">
                  <Plus size={21} />
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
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
  useLayoutEffect(() => {
    const area = output.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = Math.ceil(area.scrollHeight + 2) + "px";
  }, [text]);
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
                <div data-art-band="" className={s.tone} aria-hidden="true" />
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
            <fieldset id="level" className={s.options}>
              <legend>Website package</legend>
              {projects.map((p, i) => (
                <label key={p.slug}>
                  <input
                    type="radio"
                    name="package"
                    checked={index === i}
                    value={i}
                    onChange={() => change(i)}
                  />
                  <b>{p.tier}</b>
                  <span>From {p.price}</span>
                </label>
              ))}
            </fieldset>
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
            <div aria-hidden="true" className={s.counter} data-limit={text.length >= 1150}>
              {text.length} / 1,200
            </div>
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
        gsap.fromTo(
          "#intro [data-status-dot]",
          { scale: 0.78 },
          {
            scale: 1.12,
            yoyo: true,
            repeat: 3,
            duration: 0.43,
            ease: "sine.inOut",
            clearProps: "transform",
          },
        );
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
          .timeline({ scrollTrigger: scrub("#process", small ? "bottom 72%" : "top 18%") })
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
          )
          .from(
            "#process [data-stop]",
            { backgroundColor: "#131925", color: "#ffffff", ease: "none", stagger: 0.22, duration: 0.12 },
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
          .from(
            "#pricing [data-art-band]",
            { yPercent: -55, opacity: 0.18, duration: 0.72, stagger: 0.09, ease: "power3.out" },
            0,
          )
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
    <div className={s.site} id="top" ref={scope} onPointerMove={reflect}>
      {children}
    </div>
  );
}
