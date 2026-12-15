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
          // Swap the toppings at the summit of each skip. The feet, visor,
          // paper, morning light and shadow share the same short timeline.
          const opening = root.current.querySelector<HTMLElement>("#morning")!;
          const story = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
          const center = "50% 50%";
          story
            .set("[data-garnish=hot],[data-name=house],[data-beanstamp]", { opacity: 0 })
            .set("[data-garnish=ice],[data-shades],[data-orbit=ice],[data-name=iced],[data-light=iced]", {
              opacity: 1,
            })
            .set("[data-paper]", { fill: "#c2f6ea" })
            .set("[data-edge]", { fill: "#6ed5c5" })
            .set("[data-sneaker]", { fill: "#478aeb" })
            .set("[data-sky] > circle:last-of-type", { fill: "#62c6b0" })
            .set("[data-beams] path", { fill: "#a5ead6" })
            .set("[data-headline] [data-accent]", { color: "#1a5865" })
            .from("[data-label]", { x: -12, opacity: 0.7, duration: 0.44 }, 0)
            .from("[data-headline]", { y: 14, opacity: 0.7, stagger: 0.06, duration: 0.58 }, 0)
            .from("[data-swoop]", { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.56 }, 0.23)
            .from("[data-copy]", { y: 8, opacity: 0.75, duration: 0.42 }, 0.12)
            .from("[data-sky]", { scale: 0.76, transformOrigin: center, duration: 0.77, ease: bounce }, 0)
            .from("[data-beams]", { rotation: -42, transformOrigin: center, duration: 1.1 }, 0)
            .from("#morning [data-horizon]", { y: 74, duration: 1.25, ease: "power3.out" }, 0)
            .from("[data-shadow]", { scaleX: 0.25, transformOrigin: center, duration: 0.62 }, 0)
            .from(
              "[data-stride]",
              {
                x: mobile ? -24 : -52,
                y: -14,
                rotation: -11,
                transformOrigin: "50% 95%",
                duration: 0.8,
                ease: bounce,
              },
              0,
            )
            .from(
              "[data-rays]",
              { scale: 0.55, transformOrigin: center, opacity: 0.15, ease: bounce, duration: 0.56 },
              0.27,
            )
            .from(
              "[data-orbit=ice] > *",
              {
                scale: 0.38,
                rotation: -70,
                transformOrigin: center,
                stagger: 0.09,
                duration: 0.68,
                ease: bounce,
              },
              0.1,
            )
            .from(
              "[data-shades]",
              { y: -20, rotation: 18, transformOrigin: center, duration: 0.65, ease: bounce },
              0.18,
            )
            .to(
              "[data-peace]",
              {
                rotation: 11,
                transformOrigin: "48% 92%",
                duration: 0.15,
                repeat: 3,
                yoyo: true,
                ease: "sine.inOut",
              },
              0.56,
            );

          const jump = (at: number) => {
            story
              .to(
                "[data-skip]",
                {
                  y: mobile ? -24 : -30,
                  rotation: -6,
                  transformOrigin: "50% 72%",
                  duration: 0.24,
                  ease: "power1.out",
                },
                at,
              )
              .to("[data-skip]", { y: 0, rotation: 0, duration: 0.32, ease: "back.out(1.8)" }, at + 0.24)
              .to(
                "[data-sock=left]",
                {
                  rotation: 20,
                  transformOrigin: "75% 10%",
                  duration: 0.23,
                  repeat: 1,
                  yoyo: true,
                  ease: "sine.inOut",
                },
                at,
              )
              .to(
                "[data-sock=right]",
                {
                  rotation: -22,
                  transformOrigin: "15% 12%",
                  duration: 0.24,
                  repeat: 1,
                  yoyo: true,
                  ease: "sine.inOut",
                },
                at,
              )
              .to(
                "[data-shadow]",
                {
                  scaleX: 0.7,
                  transformOrigin: center,
                  duration: 0.25,
                  repeat: 1,
                  yoyo: true,
                  ease: "sine.inOut",
                },
                at,
              )
              .to("[data-beams]", { rotation: "+=45", duration: 0.92, transformOrigin: center }, at)
              .to(
                "[data-rays]",
                {
                  scale: 1.08,
                  rotation: 3,
                  transformOrigin: center,
                  duration: 0.28,
                  yoyo: true,
                  repeat: 1,
                },
                at,
              );
          };
          jump(1.24);
          story
            .to("[data-light=iced]", { opacity: 0, duration: 0.48 }, 1.22)
            .to("[data-light=citrus]", { opacity: 1, duration: 0.48 }, 1.22)
            .to("[data-sky] > circle:last-of-type", { fill: "#ff8258", duration: 0.46 }, 1.2)
            .to("[data-beams] path", { fill: "#ffbb7a", duration: 0.46 }, 1.2)
            .to("[data-headline] [data-accent]", { color: "#b12a13", duration: 0.38 }, 1.26)
            .to("[data-name=iced]", { opacity: 0, y: -10, duration: 0.16 }, 1.27)
            .fromTo("[data-name=citrus]", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.26 }, 1.43)
            .to("[data-shades]", { opacity: 0, y: -10, duration: 0.18 }, 1.27)
            .to(
              "[data-orbit=ice]",
              { opacity: 0, scale: 1.2, transformOrigin: center, duration: 0.23 },
              1.26,
            )
            .to("[data-garnish=ice]", { opacity: 0, y: -20, duration: 0.19 }, 1.27)
            .fromTo(
              "[data-garnish=orange]",
              { opacity: 0, y: -25 },
              { opacity: 1, y: 0, duration: 0.32, ease: bounce },
              1.4,
            )
            .to("[data-sneaker]", { fill: "#e7381b", duration: 0.3 }, 1.3)
            .to("[data-paper]", { fill: "#ffdd73", duration: 0.3 }, 1.3)
            .to("[data-edge]", { fill: "#ffa538", duration: 0.3 }, 1.3)
            .to("[data-orbit=orange]", { opacity: 1, duration: 0.16 }, 1.46)
            .from(
              "[data-orbit=orange] > *",
              {
                scale: 0.28,
                rotation: -95,
                transformOrigin: center,
                duration: 0.64,
                stagger: 0.05,
                ease: bounce,
              },
              1.45,
            )
            .to(
              "[data-peace]",
              { rotation: -14, transformOrigin: "48% 92%", duration: 0.24, yoyo: true, repeat: 1 },
              1.89,
            )
            .to(
              "[data-look]",
              { scaleY: 0.07, transformOrigin: center, duration: 0.11, repeat: 1, yoyo: true },
              2.14,
            );
          jump(2.88);
          story
            .to("[data-light=citrus]", { opacity: 0, duration: 0.59 }, 2.82)
            .to("[data-sky] > circle:last-of-type", { fill: "#ffbb46", duration: 0.55 }, 2.84)
            .to("[data-beams] path", { fill: "#ffcf5e", duration: 0.55 }, 2.84)
            .to("[data-headline] [data-accent]", { color: "#d43216", duration: 0.43 }, 2.86)
            .to("[data-name=citrus]", { opacity: 0, y: -10, duration: 0.16 }, 2.9)
            .fromTo("[data-name=house]", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.26 }, 3.06)
            .to(
              "[data-orbit=orange]",
              { opacity: 0, scale: 1.21, transformOrigin: center, duration: 0.25 },
              2.93,
            )
            .to("[data-garnish=orange]", { opacity: 0, y: -24, duration: 0.18 }, 2.92)
            .fromTo(
              "[data-garnish=hot]",
              { opacity: 0, y: -52, rotation: 15, transformOrigin: center },
              { opacity: 1, y: 0, rotation: 0, duration: 0.46, ease: "back.out(1.8)" },
              3.06,
            )
            .to("[data-paper]", { fill: "#fff9df", duration: 0.28 }, 2.96)
            .to("[data-sneaker]", { fill: "#f44b2c", duration: 0.28 }, 2.96)
            .to("[data-edge]", { fill: "#f7c780", duration: 0.28 }, 2.96)
            .fromTo(
              "[data-beanstamp]",
              { opacity: 0, scale: 0.3, rotation: 85, y: 22 },
              { opacity: 1, scale: 1, rotation: 0, y: 0, duration: 0.67, stagger: 0.12, ease: bounce },
              3.13,
            )
            .to(
              "[data-peace]",
              {
                rotation: 15,
                transformOrigin: "48% 92%",
                duration: 0.18,
                yoyo: true,
                repeat: 3,
                ease: "sine.inOut",
              },
              3.61,
            )
            .to(
              "[data-look]",
              { scaleY: 0.05, transformOrigin: center, duration: 0.105, repeat: 1, yoyo: true },
              3.99,
            );
          let onStage = false;
          let replay = true;
          const sync = () => {
            if (document.hidden || !onStage) {
              story.pause();
            } else if (replay) {
              replay = false;
              story.restart();
            } else if (story.progress() < 1) story.play();
          };
          const visibility = new IntersectionObserver(
            ([entry]) => {
              // Anchor scrolling can leave a fractional pixel of the checkerboard at the edge.
              if (!entry.isIntersecting || entry.intersectionRatio <= 0.002) {
                replay = true;
                onStage = false;
              } else if (entry.intersectionRatio >= 0.24) {
                onStage = true;
              }
              sync();
            },
            { threshold: [0, 0.002, 0.24] },
          );
          visibility.observe(opening);
          document.addEventListener("visibilitychange", sync);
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
            .from("[data-order-no]", { scale: 0, stagger: 0.045, duration: 0.32, ease: bounce }, 0.25)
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
          gsap
            .timeline({ scrollTrigger: scrub("special", '[data-illustration="daybreak-soda"]') })
            .from("[data-orange]", { rotation: -58, transformOrigin: center, duration: 1, ease: "none" }, 0)
            .from(
              "[data-fizz] circle",
              { y: 11, opacity: 0.18, duration: 0.56, stagger: 0.065, ease: "none" },
              0.1,
            )
            .from("[data-seal]", { rotation: -50, scale: 0.82, duration: 1, ease: "none" }, 0)
            .from(
              "[data-soda]",
              {
                y: mobile ? -14 : -24,
                stagger: 0.24,
                ease: "none",
              },
              0,
            );
          gsap
            .timeline({ scrollTrigger: enter("bakery") })
            .from("[data-bake]", {
              y: mobile ? -9 : -21,
              rotation: (_, el) => (el.dataset.bake === "bun" ? 8 : -8),
              stagger: 0.13,
              duration: 0.6,
              ease: bounce,
            })
            .from(
              "[data-crumbs]",
              { scale: 0.35, opacity: 0, stagger: 0.11, duration: 0.6, ease: bounce },
              0.22,
            );
          gsap
            .timeline({ scrollTrigger: scrub("roast", '[data-illustration="daybreak-bag"]') })
            .from("[data-bean]", {
              rotation: (i) => (i ? -80 : 80),
              transformOrigin: "50% 50%",
              y: (i) => (i ? -44 : 44),
              x: (i) => (i ? 16 : -16),
              ease: "none",
            })
            .from(
              "[data-dawn]",
              { y: 40, scale: 0.8, rotation: -13, transformOrigin: center, duration: 0.65, ease: "none" },
              0,
            )
            .from(
              '[data-illustration="daybreak-taste"]',
              {
                scale: 0.68,
                rotation: -20,
                transformOrigin: center,
                stagger: 0.08,
                duration: 0.4,
                ease: "none",
              },
              0,
            )
            .from("[data-fields]", { y: 85, ease: "none" }, 0);
          gsap
            .timeline({ scrollTrigger: enter("brew") })
            .from("[data-drop]", { y: -7, opacity: 0, duration: 0.44, repeat: 2, ease: "power1.in" })
            .from(
              "[data-coffee]",
              { scaleY: 0.05, transformOrigin: "50% 96%", duration: 1.25, ease: "power1.out" },
              0,
            )
            .from(
              "[data-step]",
              {
                scale: 0.35,
                rotation: mobile ? -15 : -30,
                stagger: 0.22,
                duration: 0.46,
                ease: bounce,
              },
              0,
            );
          gsap
            .timeline({ scrollTrigger: enter("questions") })
            .from("[data-faq-rule]", {
              scaleX: 0.1,
              transformOrigin: "right",
              duration: 0.55,
              stagger: 0.09,
              ease: "power2.out",
            })
            .from(
              "[data-steam-query]",
              { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.78, ease: "power1.out" },
              0.1,
            )
            .from("footer [data-horizon]", { y: 64, duration: 0.95, ease: "power3.out" }, 0.1);
          const controller = new AbortController();
          for (const element of root.current.querySelectorAll<HTMLElement>("[data-depth]")) {
            const tilt = (x = 0, y = 0) => {
              element.style.setProperty("--rx", -y * 7 + "deg");
              element.style.setProperty("--ry", x * 8 + "deg");
              element.style.setProperty("--offsetX", -x * 13 + "px");
              element.style.setProperty("--offsetY", -y * 13 + "px");
              element.style.setProperty("--lift", x || y ? "15px" : "0px");
            };
            const opts = { signal: controller.signal, passive: true };
            element.addEventListener(
              "pointermove",
              (e) => {
                if (e.pointerType === "touch") return;
                const rect = element.getBoundingClientRect();
                tilt(
                  ((e.clientX - rect.left) / rect.width) * 2 - 1,
                  ((e.clientY - rect.top) / rect.height) * 2 - 1,
                );
              },
              opts,
            );
            element.addEventListener("pointerleave", () => tilt(), opts);
            element.addEventListener("pointercancel", () => tilt(), opts);
            controller.signal.addEventListener("abort", () => tilt());
          }
          const size = new ResizeObserver(() => ScrollTrigger.refresh(true));
          size.observe(root.current);
          return () => {
            visibility.disconnect();
            document.removeEventListener("visibilitychange", sync);
            size.disconnect();
            controller.abort();
          };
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
