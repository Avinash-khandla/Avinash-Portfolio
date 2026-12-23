import { PROFILE } from '../data/portfolioData.js';

const QUICK_FACTS = [
  { label: 'Degree', value: 'B.E. Information Technology' },
  { label: 'Academic Standing', value: '8.35 CGPA (Sem 6)' },
  { label: 'Expected Graduation', value: '2027 · GTU' },
  { label: 'Location', value: PROFILE.location },
];

export default function AboutSection() {
  return (
    <section id="about" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Learning fundamentals deeply and shipping real software.</h2>
        </div>

        <div className="about-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
            <p style={{ margin: 0 }}>
              I am a final-year Information Technology engineering student at Swami Aatmanand Saraswati Institute of Technology, Surat (Gujarat Technological University), with a strong interest in full-stack web development and software engineering.
            </p>
            <p style={{ margin: 0 }}>
              I enjoy learning how frontend interfaces, backend APIs, authentication, and relational databases work together, and turning those concepts into practical applications that solve real problems.
            </p>
            <p style={{ margin: 0 }}>
              Alongside my university curriculum, I am actively strengthening my full-stack foundations through CodeWithHarry&apos;s Sigma Web Development course and have completed foundational Microsoft Azure and AI training through CloudThat Technologies. I am currently looking for software development internship opportunities where I can contribute, learn from experienced engineers, and grow in a production environment.
            </p>
          </div>

          <div className="about-facts">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="card fact-card">
                <div className="fact-label">{fact.label}</div>
                <div className="fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
