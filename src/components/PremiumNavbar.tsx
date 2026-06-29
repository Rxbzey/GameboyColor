import { useState, useEffect } from "react";

type NavTheme = "light" | "dark";

const navItems = [
  { label: "Overview", href: "#legacy" },
  { label: "Gallery", href: "#journey" },
  { label: "History", href: "#journey" },
  { label: "Specs", href: "#journey" },
];

export default function PremiumNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<NavTheme>("light");

  useEffect(() => {
    const scrollSentinel = document.querySelector(".nav-scroll-sentinel");
    const themedSections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-theme]"),
    );

    const scrollObserver = scrollSentinel
      ? new IntersectionObserver(([entry]) => {
          setScrolled(!entry.isIntersecting);
        })
      : null;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visibleSection) {
          return;
        }

        const nextTheme =
          visibleSection.target.getAttribute("data-nav-theme") === "dark"
            ? "dark"
            : "light";

        setTheme(nextTheme);
      },
      {
        rootMargin: "-12% 0px -68% 0px",
        threshold: [0, 0.2, 0.45, 0.7],
      },
    );

    if (scrollSentinel) {
      scrollObserver?.observe(scrollSentinel);
    }

    themedSections.forEach((section) => sectionObserver.observe(section));

    return () => {
      scrollObserver?.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const navbarClassName = [
    "premium-navbar",
    scrolled ? "is-scrolled" : "at-top",
    theme === "dark" ? "theme-dark" : "theme-light",
  ].join(" ");

  return (
    <>
      <span className="nav-scroll-sentinel" aria-hidden="true" />
      <nav className={navbarClassName}>
        <div className="navbar-content">
          <div className="navbar-left">
            <img
              src="/assets/logo.png"
              alt="Game Boy"
              className="navbar-logo"
            />
          </div>

          <div className="navbar-center">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="navbar-right">
            <span className="navbar-sound">SOUND</span>
            <div className="equalizer">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="equalizer-bar"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
