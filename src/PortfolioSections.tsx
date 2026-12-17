import { educationItems, experienceItems, projectItems, skillGroups } from "./portfolioContent";

export function PortfolioSections() {
  return (
    <>
      <div className="resume-grid">
        <section id="experience" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="M3 7h18v14H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3"/>
            </svg>
            Experience
          </h2>
          <ol className="timeline">
            {experienceItems.map(({ company, role, period, location, highlights }) => (
              <li className="timeline__item" key={company}>
                <div className="timeline__heading">
                  <h3>{company}</h3>
                  <p className="timeline__date">{period}</p>
                </div>
                <p className="timeline__role">
                  {role}
                  {location && <span className="timeline__location"> · {location}</span>}
                </p>
                <ul className="timeline__highlights">
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <aside className="resume-sidebar" aria-label="Skills, education, and languages">
          <section id="skills" aria-labelledby="skills-title">
            <h2 className="section-title" id="skills-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>
              </svg>
              Technical skills
            </h2>
            <dl className="skill-groups">
              {skillGroups.map(({ name, tools }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="education-title">
            <h2 className="sidebar-title" id="education-title">Education</h2>
            <ul className="education-list">
              {educationItems.map((degree) => <li key={degree}>{degree}</li>)}
            </ul>
            <p>University of Vlora, Albania</p>
          </section>

          <section aria-labelledby="languages-title">
            <h2 className="sidebar-title" id="languages-title">Languages</h2>
            <p>Albanian (native)</p>
            <p>English (C1 listening and reading, B2 speaking and writing)</p>
          </section>
        </aside>
      </div>

      <section className="projects" id="projects" aria-labelledby="projects-title">
        <h2 className="section-title" id="projects-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M2 5h8l2 3h10v12H2z"/>
          </svg>
          Selected projects
        </h2>
        <div className="project-grid">
          {projectItems.map(({ name, organization, summary, tags }) => (
            <article className="project" key={name}>
              <p className="project__organization">{organization}</p>
              <h3>{name}</h3>
              <p className="project__summary">{summary}</p>
              <ul className="tag-list" aria-label="Project details">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
