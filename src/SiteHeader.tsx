import type { NavItem } from "./portfolioContent";

type SiteHeaderProps = {
  navigationItems: NavItem[];
  emailAddress: string;
  linkedinUrl: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="menu-icon">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function SiteHeader({
  navigationItems,
  emailAddress,
  linkedinUrl,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a href="#top" className="brand-mark">
        <span className="brand-mark__dot" aria-hidden="true" />
        Refail Gjeli
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={isMenuOpen}
        aria-controls="site-menu"
        aria-label="Toggle navigation menu"
        onClick={onToggleMenu}
      >
        <MenuIcon />
      </button>

      <div id="site-menu" className={`site-menu ${isMenuOpen ? "site-menu--open" : ""}`}>
        <nav className="site-nav" aria-label="Primary">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href} onClick={onCloseMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`mailto:${emailAddress}`} className="header-link" onClick={onCloseMenu}>
            Email
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="header-link header-link--solid"
            onClick={onCloseMenu}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}
