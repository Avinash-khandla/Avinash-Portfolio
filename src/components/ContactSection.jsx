import { useState } from 'react';
import { Mail, Github, Linkedin, FileDown, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="contact" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact &amp; Resume</span>
          <h2 className="section-title">Have an opportunity or interesting project in mind? Let&apos;s connect.</h2>
          <p className="section-lead">
            I am open to software development internships, technical interviews, and collaborative engineering projects.
          </p>
        </div>

        <div className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'space-between' }}>
            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="card contact-tile">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="icon-chip">
                    <Mail size={17} />
                  </span>
                  <ArrowUpRight size={15} color="var(--text-muted)" />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginTop: '0.35rem' }}>Email</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
                  {PROFILE.email}
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card contact-tile"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="icon-chip">
                    <Github size={17} />
                  </span>
                  <ArrowUpRight size={15} color="var(--text-muted)" />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginTop: '0.35rem' }}>GitHub</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  @Avinash-khandla
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card contact-tile"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="icon-chip">
                    <Linkedin size={17} />
                  </span>
                  <ArrowUpRight size={15} color="var(--text-muted)" />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginTop: '0.35rem' }}>LinkedIn</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  /in/avinashkhandla12
                </div>
              </a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={16} />
                <span>Send Email</span>
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={16} color="var(--success)" /> : <Copy size={16} />}
                <span>{copied ? 'Email Copied' : 'Copy Email Address'}</span>
              </button>
            </div>
          </div>

          <aside className="resume-panel">
            <div>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-blue)' }}>
                CURRICULUM VITAE
              </span>
              <h3 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.25rem' }}>Resume / CV</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Review my academic background, coursework, technical skills, and deployed projects in a concise one-page resume format.
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <a
                  href={PROFILE.resumePath}
                  download="Avinash_Khandla_Resume.pdf"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <FileDown size={16} />
                  <span>Download Resume (PDF)</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                >
                  <ArrowUpRight size={15} />
                  <span>View Resume in Browser</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
