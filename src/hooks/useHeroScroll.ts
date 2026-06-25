import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHeroScroll(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const context = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(
          [
            ".site-nav",
            ".hero-kicker",
            ".title-line",
            ".hero-copy",
            ".hero-actions",
            ".hero-stat",
            ".design-note",
            ".side-marker",
          ],
          { clearProps: "all", opacity: 1, y: 0, scale: 1 },
        );
        return;
      }

      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".site-nav", { y: -18, opacity: 0, duration: 0.8 })
        .from(
          ".hero-kicker",
          { y: 14, opacity: 0, duration: 0.6 },
          "-=0.5",
        )
        .from(
          ".title-line",
          { yPercent: 105, opacity: 0, duration: 1.05, stagger: 0.1 },
          "-=0.45",
        )
        .from(
          [".hero-copy", ".hero-actions"],
          { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 },
          "-=0.55",
        )
        .from(
          [".hero-stat", ".design-note"],
          { x: 18, opacity: 0, duration: 0.65, stagger: 0.08 },
          "-=0.75",
        )
        .from(
          ".side-marker",
          { opacity: 0, duration: 0.55 },
          "-=0.45",
        );

      const desktop = gsap.matchMedia();

      desktop.add("(min-width: 900px)", () => {
        const scroll = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=70%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        scroll
          .to(".hero-title", { xPercent: -5, ease: "none" }, 0)
          .to(
            ".stats-panel",
            { yPercent: -14, opacity: 0.72, ease: "none" },
            0,
          )
          .to(
            root,
            { backgroundColor: "#eceee9", ease: "none" },
            0,
          );
      });

      return () => desktop.revert();
    }, root);

    return () => context.revert();
  }, [rootRef]);
}
