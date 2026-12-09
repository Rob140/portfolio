import {
  DEVELOPER_PROFILE,
  PORTFOLIO_PROJECTS,
  LEARNING_JOURNEY,
  TEAM_VALUES,
} from '@/lib/projectsData';
import { ContactForm } from '@/components/ContactForm';

export default function PortfolioHomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero-section" aria-labelledby="hero-name">
        <div>
          <span className="eyebrow">{DEVELOPER_PROFILE.role}</span>
          <h1 id="hero-name" className="hero-title">
            {DEVELOPER_PROFILE.headline}
          </h1>
          <p className="hero-copy">{DEVELOPER_PROFILE.bio}</p>

          <div className="stack-badges" aria-label="Core tech stack">
            {['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Git'].map((tech) => (
              <span className="tech-pill" key={tech}>
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <aside className="card-panel" aria-labelledby="facts-heading">
          <h2 id="facts-heading" style={{ margin: '0 0 1rem', fontSize: '1.05rem' }}>
            Quick Facts
          </h2>
          <div className="stats-strip" style={{ marginBottom: '0.75rem' }}>
            {DEVELOPER_PROFILE.quickFacts.map((fact) => (
              <div className="stat-box" key={fact.label}>
                <div className="stat-num">{fact.value}</div>
                <div className="stat-label">{fact.label}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '0 0 0.75rem' }}>
            📍 {DEVELOPER_PROFILE.location}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              My GitHub Profile ↗
            </a>
            {DEVELOPER_PROFILE.vercelUrl && (
              <a
                href={DEVELOPER_PROFILE.vercelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                ▲ My Vercel Profile ↗
              </a>
            )}
          </div>
        </aside>
      </section>

      {/* 2. Skills */}
      <section aria-labelledby="skills-heading">
        <div className="section-head">
          <div>
            <h2 id="skills-heading" className="section-title">Technical Stack</h2>
            <p className="section-sub">The tools I use to build my projects every day.</p>
          </div>
        </div>
        <div className="skills-grid">
          {DEVELOPER_PROFILE.skills.map((group) => (
            <article className="card-panel scroll-reveal" key={group.group}>
              <h3 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem', color: 'var(--color-brand)' }}>
                {group.group}
              </h3>
              <ul style={{ margin: 0, paddingInlineStart: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Deployed Projects */}
      <section id="projects" aria-labelledby="projects-heading">
        <div className="section-head">
          <div>
            <h2 id="projects-heading" className="section-title">Live Projects</h2>
            <p className="section-sub">Built with Next.js and deployed on Vercel — click to try them live.</p>
          </div>
        </div>

        <div className="projects-grid">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="project-card scroll-reveal"
              style={{ '--card-accent': project.accent }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-brand)' }}>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{project.title}</h3>

              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {project.tagline}
              </p>

              <ul style={{ margin: 0, paddingInlineStart: '1.2rem', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 'auto' }}>
                {project.stack.map((tech) => (
                  <span className="tech-pill" key={tech} style={{ fontSize: '0.72rem' }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Live Demo ↗<span className="visually-hidden"> of {project.title}</span>
                  </a>
                ) : (
                  <span className="btn btn-secondary" aria-disabled="true" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                    Live demo coming soon
                  </span>
                )}
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Source Code<span className="visually-hidden"> of {project.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Learning Journey */}
      <section id="journey" aria-labelledby="journey-heading">
        <div className="section-head">
          <div>
            <h2 id="journey-heading" className="section-title">My Learning Journey</h2>
            <p className="section-sub">How I taught myself frontend development, step by step.</p>
          </div>
        </div>
        <ol className="journey-timeline">
          {LEARNING_JOURNEY.map((step) => (
            <li className="journey-item scroll-reveal" key={step.title}>
              <span className="journey-period">{step.period}</span>
              <h3 className="journey-title">{step.title}</h3>
              <p className="journey-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. What I Bring to a Team */}
      <section aria-labelledby="values-heading">
        <div className="section-head">
          <div>
            <h2 id="values-heading" className="section-title">What I Bring to a Team</h2>
            <p className="section-sub">Why I’m ready for my first frontend developer role.</p>
          </div>
        </div>
        <div className="values-grid">
          {TEAM_VALUES.map((value) => (
            <article className="card-panel scroll-reveal" key={value.title}>
              <div className="value-icon" aria-hidden="true">{value.icon}</div>
              <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.02rem' }}>{value.title}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Contact */}
      <section id="contact" aria-labelledby="contact-heading">
        <div className="section-head">
          <div>
            <h2 id="contact-heading" className="section-title">Get In Touch</h2>
            <p className="section-sub">
              Hiring for a junior frontend role? I’d love to hear from you.
            </p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
