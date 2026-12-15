"use client";

import { useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { LinkedIcon, Logo } from "./Brand";
import { linkedin } from "./shared";
import { projects } from "./projects";
import s from "./home.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const nav = ["Work", "Process", "Pricing", "FAQ"];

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
            <a href={"#" + label.toLowerCase()} key={label} onClick={() => setOpen(false)}>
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

export function Budget() {
  const [index, setIndex] = useState(0);
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");
  const output = useRef<HTMLTextAreaElement>(null);
  const text =
    "Hi Zaheer, I’m interested in " +
    projects[index].idea +
    (topic.trim() ? " for " + topic.trim().replace(/[.?!]+$/, "") : "") +
    ". Could we discuss the scope, cost and timeline here on LinkedIn?";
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
              Project <em>pricing.</em>
            </h2>
            <p>
              Starting prices in Indian rupees. I’ll confirm the scope and total in writing before we start.
            </p>
          </div>
          <div className={s.rates}>
            {projects.map((p, i) => (
              <div className={s.rate} key={p.slug}>
                <div className={s.rule} data-line="" />
                <div>
                  <h3>{p.tier}</h3>
                  <a className={s.smallLink} href={`/${p.slug}`}>
                    See {p.name}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
                <p>{p.scope}</p>
                <div className={s.amount}>
                  <small>From </small>
                  {p.price}
                </div>
                <a
                  href="#brief"
                  onClick={() => change(i)}
                  className={s.pick}
                  aria-label={"Start a " + p.tier + " project"}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>
            ))}
          </div>
          <p className={s.note}>
            Domain registration, hosting, and paid third-party services are separate.
          </p>
        </div>
      </section>
      <section id="brief" className={s.brief}>
        <div className={s.frame}>
          <div>
            <h2>
              Draft a <em>brief.</em>
            </h2>
            <p>
              Choose a starting point and tell me a little about your business. You can edit the message on
              LinkedIn before sending.
            </p>
            <label htmlFor="level">Website style</label>
            <select id="level" value={index} onChange={(e) => change(+e.target.value)}>
              {projects.map((p, i) => (
                <option key={p.slug} value={i}>
                  {p.tier} · {p.name}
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
            </div>
            <div className={s.rule} data-line="" />
            <textarea ref={output} aria-label="Your message preview" readOnly value={text} />
            <div className={s.actions}>
              <button className={s.button} onClick={copy}>
                {status.startsWith("Copied") ? <Check size={18} /> : <Copy size={18} />}Copy message
              </button>
              <a className={s.smallLink} target="_blank" rel="noopener noreferrer" href={linkedin}>
                Open LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>
            <span role="status" className={s.status}>
              {status || "Nothing is sent automatically."}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export function Choreography({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        { active: "(prefers-reduced-motion: no-preference)", small: "(max-width: 760px)" },
        ({ conditions }) => {
          if (!conditions?.active) return;
          const small = conditions.small;
          const enter = (trigger: string) => ({
            trigger,
            start: "top 88%",
            toggleActions: "play none none none",
          });
          const scrub = (trigger: string, end: string) => ({ trigger, start: "top 90%", end, scrub: true });
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .from("#intro [data-enter]", { y: small ? 6 : 14, opacity: 0.35, duration: 0.6, stagger: 0.07 })
            .from("#intro [data-stroke]", { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.82 }, 0.18)
            .from("#work article", { y: small ? 9 : 22, scale: 0.97, duration: 0.72, stagger: 0.09 }, 0.1);
          gsap.from("#services [data-symbol]", {
            rotate: -32,
            scale: 0.65,
            duration: 0.56,
            stagger: 0.1,
            ease: "back.out(1.6)",
            scrollTrigger: enter("#services"),
          });
          gsap.from("#process [data-line]", {
            [small ? "scaleY" : "scaleX"]: 0,
            transformOrigin: "top left",
            ease: "none",
            scrollTrigger: scrub("#process", "top 32%"),
          });
          gsap.from("#pricing [data-line]", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.62,
            stagger: 0.1,
            scrollTrigger: enter("#pricing"),
          });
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
    <div className={s.site} id="top" ref={scope}>
      {children}
    </div>
  );
}
