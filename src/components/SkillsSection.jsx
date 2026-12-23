import { Code2, Layout, Server, Database, Wrench, Cloud } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData.js';

const CATEGORY_ICONS = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  'cloud-ai': Cloud,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Skills &amp; Technologies</span>
          <h2 className="section-title">Practical tools I build and learn with.</h2>
          <p className="section-lead">
            An honest overview of the languages, frameworks, databases, and platforms used across my coursework and deployed projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article key={category.id} className="card skill-card">
                <div className="skill-card-head">
                  <span className="icon-chip">
                    <Icon size={18} />
                  </span>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{category.title}</h3>
                </div>

                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {category.description}
                </p>

                <div className="skill-badges">
                  {category.items.map((item) => (
                    <span key={item.name} className="skill-pill">
                      <span>{item.name}</span>
                      {item.note && <span className="skill-note">· {item.note}</span>}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
