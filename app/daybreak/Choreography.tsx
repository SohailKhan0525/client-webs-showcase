"use client";

import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Choreography({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia(root);
      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          small: "(max-width: 47.999rem)",
          wide: "(min-width: 48rem)",
        },
        (context) => {
          if (context.conditions?.reduce || !root.current) return;
          const mobile = context.conditions?.small;
          const enter = (id: string) => ({
            trigger: "#" + id,
            id: "coffee-" + id,
            start: "top 84%",
            once: true,
          });
          const scrub = (id: string, trigger: string) => ({
            trigger,
            id: "coffee-" + id,
            start: "top 92%",
            end: "center 50%",
            scrub: true,
          });
          const bounce = "back.out(1.6)";
          gsap
            .timeline()
            .from("[data-stride]", {
              y: mobile ? -12 : -24,
              x: mobile ? -12 : -30,
              rotation: -6,
              transformOrigin: "50% 95%",
              duration: 0.85,
              ease: bounce,
            })
            .from(
              "[data-rays]",
              { scale: 0.82, transformOrigin: "50% 50%", opacity: 0.15, ease: bounce, duration: 0.55 },
              0.35,
            );
          gsap.from("[data-menu-line]", {
            scrollTrigger: enter("menu"),
            scaleX: 0.1,
            transformOrigin: "left",
            duration: 0.65,
            ease: "power2.out",
          });
          gsap.from("[data-sun]", {
            scrollTrigger: enter("match"),
            scale: 0.6,
            rotation: mobile ? -30 : -55,
            duration: 0.8,
            ease: bounce,
          });
          gsap.from("[data-soda]", {
            scrollTrigger: scrub("special", '[data-illustration="daybreak-soda"]'),
            y: mobile ? -14 : -24,
            stagger: 0.24,
            ease: "none",
          });
          gsap.from("[data-bake]", {
            scrollTrigger: enter("bakery"),
            y: mobile ? -9 : -21,
            rotation: (_, el) => (el.dataset.bake === "bun" ? 8 : -8),
            stagger: 0.13,
            duration: 0.6,
            ease: bounce,
          });
          gsap.from("[data-bean]", {
            scrollTrigger: scrub("roast", '[data-illustration="daybreak-bag"]'),
            rotation: (i) => (i ? -80 : 80),
            transformOrigin: "50% 50%",
            y: (i) => (i ? -44 : 44),
            x: (i) => (i ? 16 : -16),
            ease: "none",
          });
          gsap.from("[data-step]", {
            scrollTrigger: { ...enter("brew"), trigger: "[data-step]" },
            scale: 0.35,
            rotation: mobile ? -15 : -30,
            stagger: 0.22,
            duration: 0.46,
            ease: bounce,
          });
          gsap.from("[data-faq-rule]", {
            scrollTrigger: enter("questions"),
            scaleX: 0.1,
            transformOrigin: "right",
            duration: 0.55,
            stagger: 0.09,
            ease: "power2.out",
          });
          const size = new ResizeObserver(() => ScrollTrigger.refresh(true));
          size.observe(root.current);
          return () => size.disconnect();
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className} id="daybreak">
      {children}
    </div>
  );
}
