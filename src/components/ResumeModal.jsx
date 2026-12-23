import { useEffect, useState } from 'react';
import { X, FileText, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function ResumeModal({ isOpen, onClose }) {
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setChecking(true);

    fetch(PROFILE.resumePath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setAvailable(res.ok && contentType.includes('pdf'));
      })
      .catch(() => {
        if (active) setAvailable(false);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resume-modal-title" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <FileText size={19} color="var(--accent-blue)" />
            <h3 id="resume-modal-title" style={{ margin: 0, fontSize: '1.1rem' }}>
              Resume Download
            </h3>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }} onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {checking ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Checking resume file availability...</p>
        ) : available ? (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              Your resume PDF is ready to download.
            </p>
            <a href={PROFILE.resumePath} download="Avinash_Khandla_Resume.pdf" className="btn btn-primary" style={{ width: '100%' }}>
              Download Avinash_Khandla_Resume.pdf
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div
              style={{
                display: 'flex',
                gap: '0.65rem',
                padding: '0.85rem',
                borderRadius: 10,
                background: 'rgba(100, 140, 255, 0.08)',
                border: '1px solid rgba(100, 140, 255, 0.25)',
                fontSize: '0.87rem',
                color: 'var(--text-secondary)',
              }}
            >
              <AlertCircle size={18} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Resume PDF Placeholder</strong>
                <p style={{ margin: '0.25rem 0 0' }}>
                  No resume PDF file was found inside the workspace files yet. Place your official PDF at{' '}
                  <code>portfolio/public/Avinash_Khandla_Resume.pdf</code> and redeploy so this button downloads it automatically.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <a href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Avinash%20Khandla`} className="btn btn-secondary btn-sm">
                Request via Email
              </a>
              <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
