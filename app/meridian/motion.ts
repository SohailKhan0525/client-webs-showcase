import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useCollectionMotion(root: RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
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
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .from(get("[data-intro]"), { y: small ? 9 : 20, stagger: 0.09, duration: 0.85 })
            .from(get("[data-watch]"), { scale: small ? 1.05 : 1.1, rotation: -6, duration: 1.5 }, 0)
            .from(
              get("[data-eclipse]"),
              { rotation: -54, opacity: 0.08, duration: 2.2, ease: "power2.inOut" },
              0,
            )
            .from(get("[data-ecliptic]"), { rotation: -17, opacity: 0.12, duration: 1.7 }, 0)
            .from(get("[data-titles]"), { opacity: 0.2, y: 9, duration: 0.8 }, 0.12)
            .fromTo(
              get("[data-watch] [data-second]"),
              { rotation: -24, svgOrigin: "0 0" },
              { rotation: 0, duration: 4, ease: "none" },
              0,
            )
            .fromTo(
              get("[data-watch] [data-minute]"),
              { rotation: -0.4, svgOrigin: "0 0" },
              { rotation: 0, duration: 4, ease: "none" },
              0,
            )
            .fromTo(
              get("[data-watch] [data-hour]"),
              { rotation: -1 / 30, svgOrigin: "0 0" },
              { rotation: 0, duration: 4, ease: "none" },
              0,
            )
            .fromTo(
              get("[data-watch] [data-reflection]"),
              { x: -480, opacity: 0.64 },
              { x: 530, opacity: 0, duration: 2, ease: "power2.inOut" },
              0.15,
            );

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
          gsap.from(get("[data-light]"), {
            opacity: 0,
            scale: 0.84,
            duration: 1.7,
            ease: "power2.out",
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
        media.revert();
      };
    },
    { scope: root },
  );
}
