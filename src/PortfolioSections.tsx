import type {
  ExperienceItem,
  ProfileNote,
  ProjectItem,
  ServiceItem,
} from "./portfolioContent";

type PortfolioSectionsProps = {
  profileNotes: ProfileNote[];
  experienceItems: ExperienceItem[];
  projectItems: ProjectItem[];
  serviceItems: ServiceItem[];
  emailAddress: string;
  linkedinUrl: string;
};

/* ── Reusable section heading ── */
function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function PortfolioSections({
  profileNotes,
  experienceItems,
  projectItems,
  serviceItems,
  emailAddress,
  linkedinUrl,
}: PortfolioSectionsProps) {
  return (
    <section className="portfolio-sections">
      <div className="sections-inner">
        {/* ── About ── */}
        <section className="section-card section-card--about" id="about">
          <SectionHeading
            kicker="About"
            title="Grounded in practical product work"
          />

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I enjoy building software that feels simple from the outside and well
                thought through on the inside. That has been the consistent thread from
                my early independent work through agency delivery and senior full-stack
                roles.
              </p>
              <p>
                Some of my experience is easy to show through roles and selected projects.
                Some of it is private or confidential, including additional Node.js work,
                AI integrations, and product features built for teams where the details
                cannot be published publicly.
              </p>
            </div>

            <dl className="profile-notes">
              {profileNotes.map((item) => (
                <div key={item.label} className="profile-note">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Experience ── */}
        <section className="section-card" id="experience">
          <SectionHeading
            kicker="Experience"
            title="Agency delivery, independent builds, and full-stack execution"
          />

          <div className="timeline-grid">
            {experienceItems.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="timeline-card"
              >
                <p className="timeline-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Projects ── */}
        <section className="section-card" id="projects">
          <SectionHeading
            kicker="Selected projects"
            title="Work worth expanding into deeper case studies"
          />

          <div className="project-grid">
            {projectItems.map((item) => (
              <article key={item.name} className="project-card">
                <div>
                  <p className="project-label">Portfolio highlight</p>
                  <h3>{item.name}</h3>
                </div>

                <p className="project-summary">{item.summary}</p>
                <p className="project-note">{item.note}</p>

                <ul className="tag-list" aria-label={`${item.name} tags`}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ── Services ── */}
        <section className="section-card" id="services">
          <SectionHeading
            kicker="What I do"
            title="Useful across the product, not only one layer of it"
          />

          <div className="service-grid">
            {serviceItems.map((item) => (
              <article key={item.title} className="service-card">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="section-card section-card--contact" id="contact">
          <SectionHeading
            kicker="Contact"
            title="Let's talk about the next build"
            description="If you're shaping a product, improving an existing application, or need someone comfortable across frontend, backend, and delivery, reach out."
          />

          <div className="contact-actions">
            <a href={`mailto:${emailAddress}`} className="cta-btn cta-btn--primary">
              {emailAddress}
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="cta-btn cta-btn--ghost"
            >
              LinkedIn profile
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
