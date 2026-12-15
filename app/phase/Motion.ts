import { useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The opening score never writes a sound or starts the synth. A gesture that
// edits or plays the instrument takes permanent precedence over the preview.
export function useStageSequence(scope: RefObject<HTMLDivElement | null>) {
  const [preview, setPreview] = useState<number | null>(2);
  const interrupted = useRef(false);
  const score = useRef<gsap.core.Timeline | null>(null);
  useGSAP(
    () => {
      const stage = scope.current?.querySelector("#intro");
      if (!stage) return;
      let started = 0;
      const show = gsap
        .timeline({
          paused: true,
          // A delayed frame mustn't prolong the show on busy devices.
          onUpdate() {
            const elapsed = (performance.now() - started) / 1000;
            if (elapsed - this.time() > 0.12 && this.time() < this.duration()) {
              this.time(elapsed, false);
            }
          },
        })
        .call(() => setPreview(2), [], 0)
        .call(() => setPreview(1), [], 1.35)
        .call(() => setPreview(null), [], 2.8);
      score.current = show;
      const observer = new IntersectionObserver(([entry]) => {
        if (interrupted.current) return;
        if (entry.isIntersecting) {
          started = performance.now();
          show.restart();
        } else {
          show.pause();
          setPreview(null);
        }
      });
      observer.observe(stage);
      return () => {
        observer.disconnect();
        score.current = null;
      };
    },
    { scope },
  );
  function takeControl() {
    interrupted.current = true;
    score.current?.pause();
    setPreview(null);
  }
  return { preview, takeControl };
}

export function useStudioMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        { narrow: "(max-width: 720px)", wide: "(min-width: 720px)" },
        (ctx) => {
          const compact = ctx.conditions?.narrow;
          const once = (trigger: string) => ({ trigger, start: "top 90%", once: true });
          const scrub = (trigger: string, end: string) => ({ trigger, start: "top 95%", end, scrub: true });
          gsap
            .timeline()
            .from("[data-title]", {
              y: compact ? 10 : 20,
              opacity: 0.46,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.08,
            })
            .from(
              "[data-metal]",
              { rotation: compact ? -4 : -11, scale: 0.91, duration: 1.3, ease: "power3.out" },
              0,
            );
          gsap.from("#intro [data-illustration=horizon]", {
            scaleY: 0.45,
            opacity: 0,
            ease: "power3.out",
            duration: 1.85,
            transformOrigin: "50% 0%",
          });
          gsap.from("#intro [data-illustration=score]", {
            scaleY: 0.5,
            opacity: 0.15,
            transformOrigin: "65% 46%",
            duration: 1.85,
            ease: "power2.out",
          });
          gsap.from("[data-orbit]", {
            rotate: -24,
            opacity: 0.05,
            duration: 1.65,
            ease: "power3.out",
            transformOrigin: "50% 50%",
          });
          gsap.from("[data-jacket]", {
            xPercent: compact ? 20 : 54,
            scale: 0.78,
            opacity: 0.3,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: once("#export"),
          });
          gsap.from("[data-sleeve]", {
            rotation: -36,
            scale: 0.85,
            duration: 1.25,
            ease: "power2.out",
            scrollTrigger: once("#export"),
          });
          gsap.from("[data-dial]", {
            scale: 0.85,
            rotate: 10,
            opacity: 0.35,
            duration: 0.84,
            ease: "power3.out",
            scrollTrigger: once("#guide"),
          });
          gsap.from("[data-spectrum]", {
            scaleY: 0.18,
            transformOrigin: "50% 50%",
            ease: "none",
            scrollTrigger: scrub("#sounds", "top 40%"),
          });
          gsap.from("[data-score-note]", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.48,
            stagger: 0.03,
            ease: "power2.out",
            scrollTrigger: once("[data-keyboard]"),
          });
          gsap.from("[data-key]", {
            y: compact ? 5 : 9,
            opacity: 0.7,
            duration: 0.42,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: once("[data-keyboard]"),
          });
          gsap.from("[data-beat]", {
            scaleY: 0.86,
            transformOrigin: "50% 50%",
            stagger: 0.014,
            duration: 0.35,
            ease: "power2.out",
            scrollTrigger: once("[data-editor]"),
          });
          gsap.from("[data-trace]", {
            autoRound: false,
            strokeDashoffset: 1,
            ease: "none",
            scrollTrigger: scrub("#tone", "top 45%"),
          });
          gsap.from("[data-tick]", {
            scaleY: 0.1,
            transformOrigin: "50% 50%",
            duration: 0.3,
            stagger: 0.005,
            scrollTrigger: once("#time"),
          });
          gsap.from("[data-rule]", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: once("#export"),
          });
          gsap.from("[data-line]", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: once("#guide"),
          });
          let live = true;
          document.fonts.ready.then(() => {
            if (live) ScrollTrigger.refresh();
          });
          return () => {
            live = false;
          };
        },
        scope,
      );
      return () => media.revert();
    },
    { scope },
  );
}
