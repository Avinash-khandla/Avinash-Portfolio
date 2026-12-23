import { ArrowRight, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <span className="status-pulse" aria-hidden="true" />
            <span>B.E. IT (2027) · Seeking Software Development Internships</span>
          </div>

          <p className="hero-kicker">
            {PROFILE.name} — {PROFILE.title}
          </p>

          <h1 className="hero-title">
            <span className="hero-gradient-text">{PROFILE.headline}</span>
          </h1>

          <p className="hero-desc">{PROFILE.heroIntro}</p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        <div className="code-window" aria-label="Developer profile summary in code format">
          <div className="code-window-bar">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <Terminal size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              developer.config.js
            </span>
          </div>

          <pre className="code-window-body mono" style={{ margin: 0 }}>
            <code>
              <span className="tok-key">const</span> developer = {'{\n'}
              {'  '}<span className="tok-prop">name</span>: <span className="tok-str">'Avinash Khandla'</span>,{'\n'}
              {'  '}<span className="tok-prop">role</span>: <span className="tok-str">'Aspiring Full Stack Developer'</span>,{'\n'}
              {'  '}<span className="tok-prop">degree</span>: <span className="tok-str">'B.E. Information Technology (2027)'</span>,{'\n'}
              {'  '}<span className="tok-prop">cgpa</span>: <span className="tok-fn">8.35</span>, <span className="tok-com">// through Semester 6</span>{'\n'}
              {'  '}<span className="tok-prop">stack</span>: [<span className="tok-str">'React'</span>, <span className="tok-str">'Node.js'</span>, <span className="tok-str">'Express'</span>, <span className="tok-str">'PostgreSQL'</span>],{'\n'}
              {'  '}<span className="tok-prop">shipped</span>: [<span className="tok-str">'TaskFlow'</span>, <span className="tok-str">'DevConnect'</span>],{'\n'}
              {'  '}<span className="tok-prop">openTo</span>: <span className="tok-str">'Software Engineering Internships'</span>,{'\n'}
              {'}'};
            </code>
          </pre>

          <div className="code-window-footer mono">
            <span>SASIT Surat · GTU</span>
            <span style={{ color: 'var(--success)' }}>2 Live Full-Stack Deployments</span>
          </div>
        </div>
      </div>
    </section>
  );
}
