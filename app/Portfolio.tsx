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
import { linkedin, personalPortfolio } from "./shared";
import { mini, packages, projects } from "./projects";
import { StudioBot } from "./StudioArt";
import { MiniOffer } from "./Mini";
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
        <a className={s.botLink} href={personalPortfolio} target="_blank" rel="noopener noreferrer">
          <StudioBot />
          <span>
            Explore my AI &amp; software projects <ArrowUpRight size={17} />
          </span>
        </a>
        <div className={s.answers}>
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
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const selected = packages[index];
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");
  const [custom, setCustom] = useState<string | null>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const amount = budget.trim();
  const personal = topic.trim().replace(/[.?!]+$/, "");
  const request = selected
    ? "I’m interested in " + selected.idea + (personal ? " for " + personal : "") + "."
    : "I’m looking for a website" + (personal ? " for " + personal : "") + ".";
  const estimate = selected
    ? " I saw your " + selected.tier + " package starts at " + selected.price + "."
    : "";
  const detail = description.trim()
    ? " About my business — " + description.trim().replace(/[.?!]+$/, "") + "."
    : "";
  const allowance = amount ? " My budget is ₹" + Number(amount).toLocaleString("en-IN") + "." : "";
  const ask =
    !selected || amount
      ? " Could you suggest what would work for me? I’d like to discuss it here on LinkedIn."
      : " Could we discuss what’s included and the timeline here on LinkedIn?";
  const text = custom ?? "Hi Zaheer, " + request + detail + estimate + allowance + ask;
  useLayoutEffect(() => {
    const area = output.current;
    if (!area) return;
    const fit = () => {
      area.style.height = "auto";
      area.style.height = Math.ceil(area.scrollHeight + 2) + "px";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [text]);
  function change(i: number) {
    setIndex(i);
    setStatus("");
  }
  function applyCard(card: { name: string; line: string }) {
    setTopic(card.name.trim());
    setDescription(card.line.trim());
    change(0);
    requestAnimationFrame(() => {
      document.getElementById("brief")?.scrollIntoView({ block: "start" });
      output.current?.focus({ preventScroll: true });
    });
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
              One-time website prices in Indian rupees. We’ll agree on the full cost and scope by text before
              I start.
            </p>
          </div>
          <MiniOffer onSelect={() => change(0)} onUse={applyCard} />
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
                  onClick={() => change(i + 1)}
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
            The demos show design possibilities. I quote extra features separately. Domain names, hosting and
            paid services cost extra.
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
              Choose a package or share your budget. Edit the draft, then copy and paste it into a LinkedIn
              message.
            </p>
            <fieldset id="level" className={s.options}>
              <legend>Website package</legend>
              {packages.map((p, i) => (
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
              <label className={s.unsure}>
                <input
                  type="radio"
                  name="package"
                  value="-1"
                  checked={index === -1}
                  onChange={() => change(-1)}
                />
                <b>Help me choose</b>
              </label>
            </fieldset>
            <div className={s.fields}>
              <div>
                <label htmlFor="business">
                  Your business <span>(optional)</span>
                </label>
                <input
                  id="business"
                  value={topic}
                  placeholder="e.g. Luna Studio"
                  maxLength={110}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    setStatus("");
                  }}
                />
              </div>
              <div>
                <label htmlFor="budget">
                  Budget in ₹ <span>(optional)</span>
                </label>
                <input
                  id="budget"
                  inputMode="numeric"
                  value={budget}
                  placeholder={"e.g. " + mini.price.slice(1)}
                  maxLength={12}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[,₹ ]/g, "");
                    if (/^\d{0,9}$/.test(value)) {
                      setBudget(value);
                      setStatus("");
                    }
                  }}
                />
              </div>
            </div>
            {description && (
              <div className={s.fromCard}>
                From your card · {description}{" "}
                <button
                  onClick={() => {
                    setDescription("");
                    setStatus("");
                  }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
          <div className={s.message}>
            <svg
              data-postmark=""
              viewBox="0 0 135 80"
              className={s.stamp}
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((i) => (
                <path key={i} transform={"translate(0 " + i * 7 + ")"} d="M2 27q16 -10 32 0t32 0" />
              ))}
              <circle cx="95" cy="40" r="36" />
              <circle cx="95" cy="40" r="29" strokeDasharray="2 4" strokeWidth="3" />
              <path
                transform="translate(77 23) scale(.86)"
                fill="currentColor"
                stroke="none"
                d="M9 2h33l-7.5 7.6h-29zM2 38l27-26h11L21 30.4h18.5L36 38zM3 28.4 19.8 12h5L1 35.3z"
              />
            </svg>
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
                  ? "Your own text is preserved. Choose “Use suggestion” to include updated details."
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
      media.add(
        { large: "(min-width: 761px)", small: "(max-width: 760px)", stacked: "(max-width:980px)" },
        ({ conditions }) => {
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
          gsap
            .timeline({ scrollTrigger: enter("#work") })
            .from("#work article", {
              y: 28,
              rotation: 1.6,
              scale: 0.98,
              duration: 0.82,
              stagger: 0.085,
              ease: "power3.out",
            })
            .from(
              "#work [data-peace]",
              { rotate: -34, transformOrigin: "30% 85%", ease: "back.out(2.2)", duration: 0.8 },
              0.15,
            )
            .from(
              "#work [data-minute]",
              { rotation: -160, svgOrigin: "0 0", duration: 1.15, ease: "power3.out" },
              0.25,
            )
            .from(
              "#work [data-illustration='phase-cover']",
              { rotate: 25, scale: 0.79, ease: "power3.out", duration: 1.25 },
              0.3,
            );
          gsap
            .timeline({ scrollTrigger: enter("#services") })
            .from(
              "#services [data-swatch]",
              {
                scale: 0.1,
                transformOrigin: "50% 50%",
                y: 18,
                stagger: 0.06,
                duration: 0.55,
                ease: "back.out(1.5)",
              },
              0,
            )
            .from(
              "#services [data-draft]",
              {
                strokeDasharray: 1,
                strokeDashoffset: 1,
                duration: 0.9,
                stagger: 0.12,
              },
              0,
            )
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
          const path = scope.current!.querySelector<SVGPathElement>("#process [data-route]")!;
          const plane = scope.current!.querySelector<SVGGElement>("#process [data-plane]")!;
          const flight = { progress: 0 };
          const length = path.getTotalLength();
          // Use the trail geometry itself for the glider’s tangent and position.
          const fly = () => {
            const d = flight.progress * length;
            const a = path.getPointAtLength(d);
            const b = path.getPointAtLength(d + 1);
            const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 18;
            const scale = 0.45 + flight.progress * 0.55;
            plane.setAttribute(
              "transform",
              "translate(" + a.x + " " + a.y + ") rotate(" + angle + ") scale(" + scale + ")",
            );
          };
          fly();
          const stacked = conditions?.stacked;
          gsap
            .timeline({ scrollTrigger: scrub("#process", stacked ? "bottom 80%" : "top 10%") })
            .from("#process [data-route]", {
              strokeDasharray: 1,
              strokeDashoffset: 1,
              ease: "none",
              duration: 1,
            })
            .to(flight, { progress: 0.999, duration: 1, ease: "none", onUpdate: fly }, 0)
            .from("#process [data-starlight]", { opacity: 0.1, y: 14, duration: 0.8 }, 0)
            .from(
              "#process [data-line]",
              {
                [stacked ? "scaleY" : "scaleX"]: 0,
                transformOrigin: "top left",
                ease: "none",
                duration: 0.85,
              },
              0.15,
            )
            .from(
              "#process [data-stop]",
              { backgroundColor: "#131925", color: "#ffffff", ease: "none", stagger: 0.22, duration: 0.12 },
              0.15,
            );
          gsap
            .timeline({ scrollTrigger: enter("#pricing") })
            .from("#pricing [data-dawn]", { y: 145, duration: 1.45, ease: "power3.out" }, 0)
            .from(
              "#pricing [data-boat]",
              { x: -92, rotation: -8, transformOrigin: "50% 80%", duration: 1.6, ease: "power3.out" },
              0,
            )
            .from("#pricing [data-sparkles] path", { opacity: 0.04, stagger: 0.1, duration: 0.75 }, 0.33)
            .from("#pricing [data-birds]", { x: 68, y: 38, duration: 1.8, ease: "sine.out" }, 0)
            .from(
              "#pricing [data-line]",
              {
                scaleX: 0,
                transformOrigin: "left",
                duration: 0.62,
                stagger: 0.1,
                ease: "power2.out",
              },
              0,
            )
            .from(
              "#pricing [data-art-band]",
              { yPercent: -55, opacity: 0.18, duration: 0.72, stagger: 0.09, ease: "power3.out" },
              0,
            )
            .from("#pricing [data-price]", { y: 14, duration: 0.65, stagger: 0.1, ease: "power3.out" }, 0.12);
          gsap
            .timeline({ scrollTrigger: scrub("#brief", "top 52%") })
            .from("#brief [data-postmark]", {
              rotation: 25,
              scale: 1.6,
              y: -12,
              opacity: 0,
              transformOrigin: "50% 50%",
              ease: "power1.in",
            })
            .from(
              "#brief [data-line]",
              {
                scaleX: 0,
                transformOrigin: "left",
                ease: "none",
              },
              0,
            );
          gsap
            .timeline({ scrollTrigger: enter("#faq") })
            .from("#faq [data-cross]", { rotate: -90, duration: 0.46, stagger: 0.07 }, 0)
            .from(
              "#faq [data-bot]",
              { y: 34, rotation: 12, transformOrigin: "center", ease: "back.out(1.75)", duration: 0.86 },
              0.05,
            )
            .to(
              "#faq [data-wave]",
              {
                rotation: -18,
                transformOrigin: "50% 90%",
                duration: 0.27,
                repeat: 3,
                yoyo: true,
                ease: "sine.inOut",
              },
              0.18,
            )
            .fromTo(
              "#faq [data-blink]",
              { scaleY: 1 },
              { transformOrigin: "center", scaleY: 0.1, yoyo: true, repeat: 1, duration: 0.09 },
              1.3,
            );
          gsap.from("#contact [data-stroke]", {
            strokeDasharray: 1,
            strokeDashoffset: 1,
            duration: 0.8,
            scrollTrigger: enter("#contact"),
          });
        },
      );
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
