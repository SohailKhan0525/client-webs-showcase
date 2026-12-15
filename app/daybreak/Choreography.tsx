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
          small: "(max-width: 47.999rem)",
          wide: "(min-width: 48rem)",
        },
        (context) => {
          if (!root.current) return;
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
            .from("[data-headline]", {
              y: 18,
              opacity: 0.48,
              stagger: 0.08,
              duration: 0.7,
              ease: "power3.out",
            })
            .from(
              "[data-swoop]",
              { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.6, ease: "power2.out" },
              0.32,
            )
            .from("[data-copy]", { y: 8, opacity: 0.5, duration: 0.5 }, 0.15)
            .from(
              "[data-sky]",
              { scale: 0.7, opacity: 0.5, transformOrigin: "50% 50%", duration: 0.8, ease: bounce },
              0,
            )
            .from(
              "[data-beams]",
              { rotation: -36, transformOrigin: "50% 50%", duration: 1.7, ease: "power3.out" },
              0,
            )
            .from("[data-shadow]", { scaleX: 0.25, transformOrigin: "50% 50%", duration: 0.8 }, 0)
            .from(
              "[data-stride]",
              {
                y: mobile ? -12 : -24,
                x: mobile ? -20 : -42,
                rotation: -10,
                transformOrigin: "50% 95%",
                duration: 0.85,
                ease: bounce,
              },
              0,
            )
            .from(
              "[data-rays]",
              { scale: 0.82, transformOrigin: "50% 50%", opacity: 0.15, ease: bounce, duration: 0.55 },
              0.35,
            )
            .to(
              "[data-peace]",
              {
                rotation: 10,
                transformOrigin: "50% 95%",
                duration: 0.16,
                repeat: 3,
                yoyo: true,
                ease: "sine.inOut",
              },
              0.75,
            )
            .to(
              "[data-look]",
              { scaleY: 0.05, transformOrigin: "50% 50%", duration: 0.095, repeat: 1, yoyo: true },
              1.23,
            );
          gsap.to("[data-checks]", {
            xPercent: -9,
            ease: "none",
            scrollTrigger: {
              id: "coffee-paper",
              trigger: "#morning",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap
            .timeline({ scrollTrigger: enter("menu") })
            .from("[data-menu-line]", {
              scaleX: 0.1,
              transformOrigin: "left",
              duration: 0.65,
              ease: "power2.out",
            })
            .from(
              "[data-drink]",
              { y: 8, rotation: -12, stagger: 0.05, duration: 0.42, ease: bounce },
              0.17,
            );
          gsap
            .timeline({ scrollTrigger: enter("match") })
            .from("[data-ticket]", { y: 24, rotate: -3, duration: 0.7, ease: bounce })
            .from(
              "[data-sun]",
              {
                scale: 0.6,
                rotation: mobile ? -30 : -55,
                duration: 0.8,
                ease: bounce,
              },
              0.2,
            );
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
          gsap
            .timeline({ scrollTrigger: scrub("roast", '[data-illustration="daybreak-bag"]') })
            .from("[data-bean]", {
              rotation: (i) => (i ? -80 : 80),
              transformOrigin: "50% 50%",
              y: (i) => (i ? -44 : 44),
              x: (i) => (i ? 16 : -16),
              ease: "none",
            })
            .from("[data-fields]", { y: 85, ease: "none" }, 0);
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
