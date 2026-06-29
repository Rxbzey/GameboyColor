import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const colors = [
  ["Kiwi", "#71b85e"],
  ["Berry", "#ba486c"],
  ["Dandelion", "#e7b846"],
  ["Grape", "#745895"],
  ["Teal", "#4d9c9a"],
] as const;

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        })
        .from(".journey-number", {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          [".journey-copy h2", ".journey-copy p"],
          {
            y: 72,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.35",
        )
        .from(
          ".color-swatch",
          {
            y: 80,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.72",
        )
        .from(
          ".journey-footnote",
          { y: 20, opacity: 0, duration: 0.55, ease: "power3.out" },
          "-=0.35",
        );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="journey-section"
      id="journey"
      data-nav-theme="light"
    >
      <div className="journey-inner">
        <p className="journey-number">02</p>
        <div className="journey-copy">
          <h2>More than a console.</h2>
          <p>
            Cabía en una mochila, pero abrió mundos enteros. El color convirtió
            cada viaje, recreo y tarde en una historia propia.
          </p>
        </div>

        <div className="color-study" aria-label="Paleta inspirada en sus colores">
          {colors.map(([name, color]) => (
            <div className="color-swatch" key={name}>
              <span style={{ backgroundColor: color }} />
              <p>{name}</p>
            </div>
          ))}
        </div>

        <p className="journey-footnote">
          Una silueta simple. Una memoria colectiva.
        </p>
      </div>
    </section>
  );
}
