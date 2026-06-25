import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneMotion } from "../sceneMotion";

const HeroScene = lazy(() => import("./HeroScene"));

gsap.registerPlugin(ScrollTrigger);

export default function ImmersiveScene() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;

    if (!scene) {
      return;
    }

    const shell = document.querySelector<HTMLElement>(".site-shell");

    if (!shell) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 900px)", () => {
        gsap.set(sceneMotion, { x: 0.1, y: 0.01, scale: 1 });

        if (reduceMotion) {
          return;
        }

        gsap.from(scene, {
          opacity: 0,
          duration: 1.25,
          delay: 0.45,
          ease: "power3.out",
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: shell,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.15,
              invalidateOnRefresh: true,
            },
          })
          .to(sceneMotion, {
            x: 0.14,
            y: 0.035,
            scale: 1.08,
            duration: 0.43,
            ease: "none",
          })
          .to(sceneMotion, {
            x: 0.32,
            y: -0.1,
            scale: 0.72,
            duration: 0.37,
            ease: "power1.inOut",
          })
          .to(sceneMotion, {
            x: 0.29,
            y: -0.07,
            scale: 0.76,
            duration: 0.2,
            ease: "none",
          });
      });

      media.add("(max-width: 899px)", () => {
        gsap.set(sceneMotion, { x: 0, y: -0.05, scale: 0.76 });

        if (reduceMotion) {
          return;
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: shell,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(sceneMotion, {
            x: 0,
            y: 0.02,
            scale: 0.82,
            duration: 0.42,
            ease: "none",
          })
          .to(sceneMotion, {
            x: 0.25,
            y: -0.16,
            scale: 0.56,
            duration: 0.58,
            ease: "power1.inOut",
          });
      });

      return () => media.revert();
    }, scene);

    return () => context.revert();
  }, []);

  return (
    <div ref={sceneRef} className="immersive-scene" aria-hidden="true">
      <Suspense fallback={<div className="model-loading">Loading object</div>}>
        <HeroScene />
      </Suspense>
    </div>
  );
}
