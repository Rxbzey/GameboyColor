import { useRef } from "react";
import { ArrowDownRight, List } from "@phosphor-icons/react";
import { useHeroScroll } from "../hooks/useHeroScroll";
import HeroGameCollage from "./HeroGameCollage";

const navItems = [
  ["Legacy", "#legacy"],
  ["Design", "#journey"],
  ["Games", "#journey"],
  ["Culture", "#journey"],
  ["Tech Specs", "#journey"],
] as const;


export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroScroll(heroRef);

  return (
    <section ref={heroRef} className="hero-surface" id="legacy">
      <HeroGameCollage />
      <div className="hero-shell">
        <nav className="site-nav" aria-label="Navegación principal">
          <a className="brand-mark" href="#legacy" aria-label="GBC, inicio">
            GBC
          </a>

          <div className="nav-links">
            {navItems.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a className="about-link" href="#journey">
              About
            </a>
            <a
              className="menu-button"
              href="#journey"
              aria-label="Ir a la siguiente sección"
            >
              <List size={18} weight="bold" />
            </a>
          </div>
        </nav>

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
  );
}
