import { useEffect, useState } from "react";
import { PortfolioSections } from "./PortfolioSections";
import { SiteHeader } from "./SiteHeader";
import { profile } from "./portfolioContent";

const tiranaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Tirane",
  hour: "2-digit",
  minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState(() => tiranaTime.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(tiranaTime.format()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <time className="local-time">{time}</time>;
}

function App() {
  return (
    <>
      <a className="skip-link" href="#experience">Skip to experience</a>
      <SiteHeader />

      <main id="top">
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro__copy page-width">
            <p className="intro__location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {profile.location} <LocalTime />
            </p>
            <h1 id="intro-title">{profile.name}<span>.</span></h1>
            <p className="intro__role">{profile.role}</p>
            <p className="intro__summary">{profile.summary}</p>
            <p className="intro__print-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>

            <div className="intro__actions">
              <a className="button button--primary" href={`mailto:${profile.email}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                Email me
              </a>
              <button className="button button--secondary" type="button" onClick={() => window.print()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zM16 11h1" />
                </svg>
                Print résumé
              </button>
              <a className="linkedin" href={profile.linkedin} aria-label="LinkedIn profile">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3ZM6.5 8A1.75 1.75 0 1 1 6.5 4.5 1.75 1.75 0 0 1 6.5 8ZM19 19h-3v-5c0-2.7-3-2.5-3 0v5h-3V9.5h3v1.2c1.5-2.4 6-2.2 6 2.5Z"/>
                </svg>
              </a>
            </div>
          </div>
        </section>

        <div className="page-width">
          <PortfolioSections />
        </div>
      </main>

      <footer className="site-footer" id="contact">
        <div className="site-footer__inner page-width">
          <div>
            <h2>Get in touch</h2>
            <p>{profile.location}</p>
          </div>
          <div className="site-footer__links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
