import { GraduationCap, Cloud, BookOpen } from 'lucide-react';
import { EDUCATION_AND_TRAINING } from '../data/portfolioData.js';

const TYPE_ICONS = {
  'Academic Degree': GraduationCap,
  'Foundational Training': Cloud,
  'Self-Paced Coursework': BookOpen,
};

export default function EducationSection() {
  return (
    <section id="education" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education &amp; Training</span>
          <h2 className="section-title">Academic foundation and continuous learning.</h2>
        </div>

        <div className="edu-grid">
          {EDUCATION_AND_TRAINING.map((entry) => {
            const Icon = TYPE_ICONS[entry.type] || GraduationCap;
            return (
              <article key={entry.title} className="card edu-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span className="icon-chip">
                    <Icon size={17} />
                  </span>
                  <span className="edu-period">{entry.period}</span>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {entry.type}
                  </div>
                  <h3 style={{ margin: '0.25rem 0 0.25rem', fontSize: '1.08rem' }}>{entry.title}</h3>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                    {entry.institution}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-violet)', marginTop: '0.2rem' }}>
                    {entry.detail}
                  </div>
                </div>

                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                  {entry.points.map((pt) => (
                    <li key={pt} style={{ marginBottom: '0.35rem' }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
