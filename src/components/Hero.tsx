import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, List } from "@phosphor-icons/react";
import { useHeroScroll } from "../hooks/useHeroScroll";
import HeroProductScene from "./HeroProductScene";
import PremiumNavbar from "./PremiumNavbar";

const navItems = [
  ["Legacy", "#legacy"],
  ["Design", "#journey"],
  ["Games", "#journey"],
  ["Culture", "#journey"],
  ["Tech Specs", "#journey"],
] as const;


export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [renderHeroScene, setRenderHeroScene] = useState(true);
  const [heroSceneExiting, setHeroSceneExiting] = useState(false);
  useHeroScroll(heroRef);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.intersectionRatio > 0.18);
      },
      { threshold: [0, 0.18, 0.4] },
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (heroVisible) {
      setRenderHeroScene(true);
      setHeroSceneExiting(false);
      return;
    }

    setHeroSceneExiting(true);

    const timeout = window.setTimeout(() => {
      setRenderHeroScene(false);
    }, 940);

    return () => window.clearTimeout(timeout);
  }, [heroVisible]);

  return (
    <>
      <PremiumNavbar />
      <section
        ref={heroRef}
        className="hero-surface"
        id="legacy"
        data-nav-theme="light"
      >
        {renderHeroScene && (
          <div
            className={`hero-product-scene ${
              heroSceneExiting ? "is-hidden" : "is-visible"
            }`}
            aria-hidden="true"
          >
            <HeroProductScene />
          </div>
        )}
        <div className="hero-shell">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-kicker">1998 - FOREVER</p>
              <h1 className="hero-title" aria-label="Play in Color">
                <span className="title-mask">
                  <span className="title-line">PLAY</span>
                </span>
                <span className="title-mask">
                  <span className="title-line title-color">IN COLOR</span>
                </span>
              </h1>
              <p className="hero-copy">
                Game Boy Color dio vida a un mundo portátil. Más que una consola,
                un ícono que definió una generación.
              </p>
              <div className="hero-actions">
                <a className="primary-cta" href="#journey">
                  Explore the Legacy
                  <ArrowDownRight size={17} weight="bold" />
                </a>
                <a className="secondary-cta" href="#journey">
                  Scroll to Journey
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
