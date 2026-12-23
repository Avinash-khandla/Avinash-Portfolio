import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.js';

function ProjectCard({ project }) {
  const [activeView, setActiveView] = useState(0);
  const currentView = project.views[activeView] || project.views[0];

  return (
    <article className="card project-card">
      <div className="project-media">
        <div className="screenshot-frame">
          <img
            src={currentView.src}
            alt={currentView.alt}
            loading="lazy"
          />
        </div>

        {project.views.length > 1 && (
          <div className="view-tabs" role="tablist" aria-label={`${project.name} screenshot views`}>
            {project.views.map((view, index) => (
              <button
                key={view.label}
                type="button"
                role="tab"
                aria-selected={activeView === index}
                className={`view-tab ${activeView === index ? 'active' : ''}`}
                onClick={() => setActiveView(index)}
              >
                {view.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="project-body">
        <div>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-blue)' }}>
            {project.subtitle}
          </span>
          <h3 style={{ margin: '0.25rem 0 0', fontSize: '1.55rem' }}>{project.name}</h3>
        </div>

        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
          {project.description}
        </p>

        <ul className="project-highlights">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="tech-row" aria-label={`${project.name} technologies`}>
          {project.tech.map((techName) => (
            <span key={techName} className="tech-badge">
              {techName}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>View Live Project</span>
            <ExternalLink size={14} />
          </a>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={15} />
              <span>GitHub Source</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">Deployed full-stack applications.</h2>
          <p className="section-lead">
            Both projects below are publicly hosted with React frontends on Vercel, Express backends on Render, and relational PostgreSQL databases on Neon.
          </p>
        </div>

        <div className="projects-stack">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
