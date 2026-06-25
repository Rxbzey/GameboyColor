"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type GameAssetType = "image" | "video";

export interface GameAsset {
  src: string;
  type: GameAssetType;
  /** Horizontal position, e.g. "52%" or "320px" */
  x: string;
  /** Vertical position, e.g. "14%" or "120px" */
  y: string;
  width: string;
  rotate?: string;
  opacity?: number;
  blur?: string;
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  /** Parallax speed multiplier used by ScrollTrigger. 1 = moves with scroll, 0 = pinned. */
  parallaxSpeed?: number;
  /** Hide this panel below the given breakpoint priority. Lower = shown first. */
  priority?: number;
}

interface HeroGameCollageProps {
  assets?: GameAsset[];
  /** How many panels to render on tablet (defaults to 7) */
  tabletCount?: number;
  /** How many panels to render on mobile (defaults to 4) */
  mobileCount?: number;
}

/* -------------------------------------------------------------------------- */
/* Example / placeholder asset set                                           */
/* -------------------------------------------------------------------------- */
/*
  Dummy local paths only — replace with real GIFs/MP4s.
  Ordered roughly by priority: lower-index panels survive the responsive
  trim down to tablet/mobile counts first.
*/
export const gameAssets: GameAsset[] = [
  {
    src: "/games/game-01.webp",
    type: "image",
    x: "52%",
    y: "10%",
    width: "220px",
    rotate: "-4deg",
    opacity: 0.22,
    blur: "2px",
    zIndex: 1,
    parallaxSpeed: 0.35,
    priority: 1,
  },
  {
    src: "/games/game-02.gif",
    type: "image",
    x: "70%",
    y: "8%",
    width: "260px",
    rotate: "3deg",
    opacity: 0.18,
    blur: "3px",
    zIndex: 1,
    parallaxSpeed: 0.4,
    priority: 2,
  },
  {
    src: "/games/game-03.gif",
    type: "image",
    x: "60%",
    y: "40%",
    width: "190px",
    rotate: "2deg",
    opacity: 0.26,
    blur: "1.5px",
    zIndex: 2,
    parallaxSpeed: 0.2,
    priority: 3,
  },
  {
    src: "/games/game-04.gif",
    type: "image",
    x: "82%",
    y: "32%",
    width: "210px",
    rotate: "-2deg",
    opacity: 0.2,
    blur: "2px",
    zIndex: 1,
    parallaxSpeed: 0.5,
    priority: 4,
  },
  {
    src: "/games/game-05.gif",
    type: "image",
    x: "40%",
    y: "55%",
    width: "180px",
    rotate: "4deg",
    opacity: 0.16,
    blur: "3px",
    zIndex: 1,
    parallaxSpeed: 0.3,
    priority: 5,
  },
  // Repetidos con diferentes posiciones
  {
    src: "/games/game-01.webp",
    type: "image",
    x: "85%",
    y: "15%",
    width: "180px",
    rotate: "5deg",
    opacity: 0.15,
    blur: "3px",
    zIndex: 0,
    parallaxSpeed: 0.45,
    priority: 6,
  },
  {
    src: "/games/game-02.gif",
    type: "image",
    x: "45%",
    y: "25%",
    width: "200px",
    rotate: "-3deg",
    opacity: 0.14,
    blur: "3.5px",
    zIndex: 0,
    parallaxSpeed: 0.25,
    priority: 7,
  },
  {
    src: "/games/game-03.gif",
    type: "image",
    x: "75%",
    y: "50%",
    width: "160px",
    rotate: "-1deg",
    opacity: 0.18,
    blur: "2.5px",
    zIndex: 1,
    parallaxSpeed: 0.35,
    priority: 8,
  },
  {
    src: "/games/game-04.gif",
    type: "image",
    x: "55%",
    y: "70%",
    width: "190px",
    rotate: "3deg",
    opacity: 0.16,
    blur: "3px",
    zIndex: 0,
    parallaxSpeed: 0.3,
    priority: 9,
  },
  {
    src: "/games/game-05.gif",
    type: "image",
    x: "90%",
    y: "65%",
    width: "170px",
    rotate: "-4deg",
    opacity: 0.14,
    blur: "3.5px",
    zIndex: 0,
    parallaxSpeed: 0.5,
    priority: 10,
  },
  {
    src: "/games/game-01.webp",
    type: "image",
    x: "35%",
    y: "75%",
    width: "150px",
    rotate: "2deg",
    opacity: 0.12,
    blur: "4px",
    zIndex: 0,
    parallaxSpeed: 0.2,
    priority: 11,
  },
  {
    src: "/games/game-02.gif",
    type: "image",
    x: "78%",
    y: "80%",
    width: "180px",
    rotate: "-2deg",
    opacity: 0.15,
    blur: "3px",
    zIndex: 1,
    parallaxSpeed: 0.4,
    priority: 12,
  },
  {
    src: "/games/game-03.gif",
    type: "image",
    x: "48%",
    y: "85%",
    width: "160px",
    rotate: "4deg",
    opacity: 0.13,
    blur: "3.5px",
    zIndex: 0,
    parallaxSpeed: 0.25,
    priority: 13,
  },
  {
    src: "/games/game-04.gif",
    type: "image",
    x: "92%",
    y: "45%",
    width: "140px",
    rotate: "-3deg",
    opacity: 0.12,
    blur: "4px",
    zIndex: 0,
    parallaxSpeed: 0.55,
    priority: 14,
  },
  {
    src: "/games/game-05.gif",
    type: "image",
    x: "38%",
    y: "35%",
    width: "170px",
    rotate: "1deg",
    opacity: 0.14,
    blur: "3px",
    zIndex: 0,
    parallaxSpeed: 0.3,
    priority: 15,
  },
];

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function HeroGameCollage({
  assets = gameAssets,
  tabletCount = 8,
  mobileCount = 5,
}: HeroGameCollageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];

    if (prefersReducedMotion) {
      // Just fade panels in instantly to their resting opacity, no movement.
      panels.forEach((panel) => {
        gsap.set(panel, { opacity: panel.dataset.targetOpacity, clearProps: "transform" });
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Entrance animation: staggered fade/scale/rotate in.
      panels.forEach((panel, i) => {
        const targetOpacity = parseFloat(panel.dataset.targetOpacity || "0.2");
        const targetRotate = panel.dataset.rotate || "0deg";

        gsap.fromTo(
          panel,
          {
            opacity: 0,
            y: 30,
            scale: 0.95,
            rotate: targetRotate,
          },
          {
            opacity: targetOpacity,
            y: 0,
            scale: 1,
            rotate: targetRotate,
            duration: 1.2,
            ease: "power3.out",
            delay: i * 0.06,
          }
        );
      });

      // Parallax on scroll: each panel drifts at its own speed.
      panels.forEach((panel) => {
        const speed = parseFloat(panel.dataset.parallaxSpeed || "0.3");
        const isUpper = panel.dataset.zone === "upper";

        gsap.to(panel, {
          y: isUpper ? -60 * speed : 60 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, [assets]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hero-collage absolute inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Collage panels */}
      <div className="hero-collage__mask absolute inset-0">
        {assets.map((asset, index) => {
          const yNum = parseFloat(asset.y);
          const zone = yNum < 50 ? "upper" : "lower";
          const responsiveClass =
            index < mobileCount
              ? ""
              : index < tabletCount
              ? "hidden sm:block"
              : "hidden lg:block";

          return (
            <div
              key={`${asset.src}-${index}`}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              data-target-opacity={asset.opacity ?? 0.2}
              data-rotate={asset.rotate ?? "0deg"}
              data-parallax-speed={asset.parallaxSpeed ?? 0.3}
              data-zone={zone}
              className={`hero-collage__panel idle-float absolute rounded-2xl overflow-hidden ${responsiveClass} ${
                asset.className ?? ""
              }`}
              style={{
                left: asset.x,
                top: asset.y,
                width: asset.width,
                zIndex: asset.zIndex ?? 0,
                filter: `blur(${asset.blur ?? "2px"})`,
                animationDelay: `${(index % 6) * 0.7}s`,
                animationDuration: `${8 + (index % 6)}s`,
                ...asset.style,
              }}
            >
              {asset.type === "video" ? (
                <video
                  src={asset.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="block w-full h-full object-cover mix-blend-multiply"
                />
              ) : (
                <img
                  src={asset.src}
                  alt=""
                  className="block w-full h-full object-cover mix-blend-multiply"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Soft contrast-reducing overlay */}
      <div className="absolute inset-0 bg-[#f6f7ef]/30" />

      {/* Radial green glow behind the Game Boy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 65% 45%, rgba(132, 204, 22, 0.22), transparent 38%)",
        }}
      />

      {/* Paper / noise texture */}
      <div className="hero-collage__noise absolute inset-0" />
    </div>
  );
}
