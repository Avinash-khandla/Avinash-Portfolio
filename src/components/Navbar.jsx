import { useState } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-link" aria-label="Avinash Khandla Home">
          <span className="brand-monogram">{PROFILE.initials}</span>
          <span className="display-font">{PROFILE.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={PROFILE.resumePath}
            download="Avinash_Khandla_Resume.pdf"
            className="btn btn-secondary btn-sm btn-resume-desktop"
          >
            <FileDown size={15} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            download="Avinash_Khandla_Resume.pdf"
            className="btn btn-secondary btn-sm"
            style={{ width: 'fit-content' }}
            onClick={() => setMenuOpen(false)}
          >
            <FileDown size={15} />
            <span>Download Resume</span>
          </a>
        </nav>
      )}
    </header>
  );
}
