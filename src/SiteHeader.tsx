import { useEffect, useRef, useState } from "react";
import { navigationItems, profile } from "./portfolioContent";

const darkModeQuery = "(prefers-color-scheme: dark)";

function getDarkMode() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : window.matchMedia(darkModeQuery).matches;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(getDarkMode);

  useEffect(() => {
    const systemTheme = window.matchMedia(darkModeQuery);
    const updateTheme = () => setIsDarkMode(getDarkMode());

    systemTheme.addEventListener("change", updateTheme);
    return () => systemTheme.removeEventListener("change", updateTheme);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function dismissOutside(event: Event) {
      const target = event.target;
      if (target instanceof Node && !navigation.current?.contains(target) && !menuButton.current?.contains(target)) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    const mobile = window.matchMedia("(max-width: 46rem)");
    const close = () => setMenuOpen(false);
    mobile.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      mobile.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  function toggleTheme() {
    const theme = isDarkMode ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setIsDarkMode(theme === "dark");

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The choice still applies to this page when storage is unavailable.
    }
  }

  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <a className="wordmark" href="#top">
          <img src="/favicon.svg" width="35" height="35" alt="" />
          {profile.name}
        </a>

        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>

        <nav ref={navigation} id="site-nav" className="site-nav" aria-label="Résumé">
          {navigationItems.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="header-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {isDarkMode ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19" />
                </>
              ) : (
                <path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z" />
              )}
            </svg>
            <span>{isDarkMode ? "Light mode" : "Dark mode"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
