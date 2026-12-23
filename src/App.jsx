import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import { PROFILE } from './data/portfolioData.js';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />
      <div className="site-wrapper">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Vite.</span>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <a href="#about" className="nav-link">About</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#contact" className="nav-link">Contact</a>
            </div>
          </div>
        </footer>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
