import type { NavItem } from "./portfolioContent";

type SiteHeaderProps = {
  navigationItems: NavItem[];
  emailAddress: string;
  linkedinUrl: string;
  isHeaderSolid: boolean;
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
  isHeaderSolid,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
}: SiteHeaderProps) {
  return (
    <header
      className={`site-header ${isHeaderSolid ? "site-header--solid" : ""}`}
    >
      <a href="#top" className="brand-mark" onClick={onCloseMenu}>
        <span className="brand-mark__dot" aria-hidden="true" />
        <span className="brand-mark__name">Refail Gjeli</span>
      </a>

      {/* Desktop nav */}
      <div className="header-right">
        <nav className="site-nav" aria-label="Primary">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="header-link header-link--solid"
        >
          LinkedIn
        </a>
      </div>

      {/* Mobile toggle */}
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={isMenuOpen}
        aria-label="Toggle navigation menu"
        onClick={onToggleMenu}
      >
        <MenuIcon />
      </button>

      {/* Mobile menu */}
      {isMenuOpen ? (
        <div
          className="site-menu--mobile"
          role="dialog"
          aria-label="Navigation menu"
        >
          <nav className="site-nav" aria-label="Primary">
            {navigationItems.map((item) => (
              <a key={item.href} href={item.href} onClick={onCloseMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${emailAddress}`}
            className="header-link"
            onClick={onCloseMenu}
          >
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
      ) : null}
    </header>
  );
}
