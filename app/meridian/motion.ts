import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// One clock controls the metal, glass, sky and three colour changes. Never
// write a preview to history, so shared watches always open as selected.
function present(root: HTMLDivElement, show: (index: number) => void) {
  const get = gsap.utils.selector(root);
  const hero = get("#solstice")[0];
  const small = window.innerWidth <= 760;
  const watch = get("[data-watch]");
  const light = get("[data-eclipse]");
  const glint = get("[data-glint]");
  const sun = get("[data-sun]");
  const shared = () => new URLSearchParams(location.search).has("dial");
  let chosen = shared();
  let ready = true;
  const change = (index: number) => {
    if (!chosen && !shared()) show(index);
  };
  const tilt = { transformOrigin: "50% 50%", ease: "power2.inOut" };
  const film = gsap
    .timeline({ paused: true, defaults: { ease: "power3.out" } })
    .from(get("[data-intro]"), { y: small ? 9 : 20, stagger: 0.09, duration: 0.85 }, 0)
    .from(get("[data-titles]"), { opacity: 0.2, y: 9, duration: 0.8 }, 0.12)
    .from(get("[data-light]"), { opacity: 0, scale: 0.84, duration: 1.7 }, 0)
    .from(get("[data-ecliptic]"), { rotation: -36, opacity: 0.12, duration: 4.7, ease: "power2.inOut" }, 0)
    .from(light, { rotation: -54, opacity: 0.08, duration: 1.4 }, 0)
    .to(light, { rotation: 77, duration: 1.3, ease: "power2.inOut" }, 1)
    .to(light, { rotation: 179, duration: 1.25, ease: "power2.inOut" }, 2.3)
    .to(light, { rotation: 360, duration: 1.2, ease: "power2.inOut" }, 3.55)
    .from(watch, { scale: small ? 1.05 : 1.1, rotation: -8, duration: 1.36 }, 0)
    .to(watch, { ...tilt, rotation: 5, scale: 1.025, duration: 1.18 }, 1.36)
    .to(watch, { ...tilt, rotation: -4, scale: 1.005, duration: 1.18 }, 2.54)
    .to(watch, { ...tilt, rotation: 0, scale: 1, duration: 1.08 }, 3.72)
    .fromTo(
      sun,
      { rotation: -142, svgOrigin: "0 0" },
      { rotation: 0, duration: 4.8, ease: "power1.inOut" },
      0,
    )
    .fromTo(
      glint,
      { rotation: -127, svgOrigin: "0 0", opacity: 0 },
      { rotation: 216, duration: 4.7, ease: "power1.inOut", opacity: 1 },
      0,
    )
    .to(glint, { opacity: 0, duration: 0.54 }, 4.26)
    .call(change, [1], 0.96)
    .call(change, [2], 2.24)
    .call(change, [0], 3.54);

  for (const [hand, rotation] of [
    ["second", -28.8],
    ["minute", -0.48],
    ["hour", -0.04],
  ] as const) {
    film.fromTo(
      get(`[data-watch] [data-${hand}]`),
      { rotation, svgOrigin: "0 0" },
      { rotation: 0, duration: 4.8, ease: "none" },
      0,
    );
  }
  for (const start of [0.48, 1.76, 3.06]) {
    film.fromTo(
      get("[data-watch] [data-reflection]"),
      { x: -480, opacity: 0.68 },
      { x: 530, opacity: 0, duration: 1.19, ease: "power1.inOut", immediateRender: false },
      start,
    );
  }
  function settle() {
    film.pause().progress(1, true);
  }
  function interrupt(event: Event) {
    if (
      event.type !== "popstate" &&
      !(
        event.target instanceof Element &&
        event.target.closest("#solstice button, #solstice input, #finishes input, #finishes button, dialog")
      )
    )
      return;
    chosen = true;
    settle();
  }
  const threshold = Math.min(0.48, (window.innerHeight / hero.clientHeight) * 0.55);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          if (!ready) {
            settle();
            change(0);
          }
          ready = true;
        } else if (ready && entry.intersectionRatio >= threshold) {
          ready = false;
          film.restart();
        }
      }
    },
    { threshold: [0, threshold] },
  );
  observer.observe(hero);
  root.addEventListener("pointerdown", interrupt, true);
  root.addEventListener("focusin", interrupt, true);
  window.addEventListener("popstate", interrupt);
  return () => {
    observer.disconnect();
    root.removeEventListener("pointerdown", interrupt, true);
    root.removeEventListener("focusin", interrupt, true);
    window.removeEventListener("popstate", interrupt);
  };
}

export function useCollectionMotion(root: RefObject<HTMLDivElement | null>, show: (index: number) => void) {
  useGSAP(
    () => {
      if (!root.current) return;
      const stopPresentation = present(root.current, show);
      const media = gsap.matchMedia(root);
      let mounted = true;
      media.add(
        {
          compact: "(max-width: 760px)",
          wide: "(min-width: 761px)",
        },
        (ctx) => {
          if (!root.current) return;
          const small = ctx.conditions?.compact;
          const get = gsap.utils.selector(root.current);
          const observe = (id: string, start = "top 85%") => ({
            trigger: get("#" + id)[0],
            start,
            id: "meridian-" + id,
            invalidateOnRefresh: true,
          });
          gsap.from(get("[data-progress]"), {
            scaleX: 0,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              id: "meridian-reading",
            },
          });
          gsap.fromTo(
            get("[data-draft] path"),
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: { ...observe("design", "top 90%"), scrub: true, end: "center 57%" },
            },
          );
          gsap.from(get("[data-lens]"), {
            scale: small ? 1.04 : 1.11,
            ease: "none",
            scrollTrigger: { ...observe("dial", "top bottom"), scrub: true, end: "bottom 10%" },
          });
          const angle = small ? 30 : 60;
          gsap
            .timeline({ scrollTrigger: { ...observe("movement"), scrub: true, end: "bottom 25%" } })
            .to(get('[data-gear="large"]'), { rotation: angle, svgOrigin: "0 0", ease: "none" }, 0)
            .to(get('[data-gear="small"]'), { rotation: -1.5 * angle, svgOrigin: "0 0", ease: "none" }, 0);
          gsap.from(get("[data-rule]"), {
            scaleX: 0.05,
            transformOrigin: "0 50%",
            duration: small ? 0.46 : 0.64,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: observe("finishes"),
          });
          gsap.from(get("[data-measure]"), {
            x: small ? -5 : -12,
            opacity: 0.25,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: observe("fit"),
          });
          gsap.fromTo(
            get("[data-outline]"),
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 1.3,
              ease: "power2.inOut",
              scrollTrigger: { ...observe("specifications", "top 86%"), id: "meridian-side-view" },
            },
          );
          gsap.from(get("#specifications dl div"), {
            x: small ? 6 : 12,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: observe("specifications", "top 86%"),
          });
          gsap.from(get("footer a span"), {
            yPercent: 22,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: get("footer")[0],
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
              id: "meridian-signature",
            },
          });
          gsap.from(get("[data-selection]"), {
            rotation: small ? -5 : -10,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              ...observe("selection", "top bottom"),
              id: "meridian-portrait",
              end: "center 55%",
              scrub: true,
            },
          });
          gsap.from(get("[data-border]"), {
            scaleX: 0.05,
            transformOrigin: "50% 50%",
            duration: small ? 0.55 : 0.85,
            ease: "power2.out",
            scrollTrigger: observe("selection", "top 91%"),
          });
        },
      );
      document.fonts.ready.then(() => {
        if (mounted) ScrollTrigger.refresh();
      });
      return () => {
        mounted = false;
        stopPresentation();
        media.revert();
      };
    },
    { scope: root },
  );
}
