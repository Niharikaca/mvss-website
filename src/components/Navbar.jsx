import React, { useState, useEffect } from 'react';
import { useLatestRelease } from '../hooks/useLatestRelease';

export default function Navbar() {
  const release = useLatestRelease();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);

      // Active section detection
      const sections = ['home', 'about', 'features', 'how-it-works', 'download', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`nav-shell ${scrolled ? 'nav-shell-scrolled' : ''}`}>
      <header className="nav-island">
        {/* Brand Section */}
        <a href="#home" className="nav-brand" aria-label="MVSS Home">
          <div className="nav-logo-box">
            <img src="/MVSSCLOGO.svg" alt="MVSS — MV Statistical Solutions logo" width="40" height="40" className="nav-logo-img" />
          </div>
          <div className="nav-brand-text">
            <span className="nav-brand-title">MVSS</span>
            <span className="nav-version-pill">
              <span className="pulse-dot"></span>
              {release.version}
            </span>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav className="nav-center-menu">
          <a 
            href="#home" 
            className={`nav-pill-link ${activeSection === 'home' ? 'is-active' : ''}`}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`nav-pill-link ${activeSection === 'about' ? 'is-active' : ''}`}
          >
            About
          </a>
          <a 
            href="#features" 
            className={`nav-pill-link ${activeSection === 'features' ? 'is-active' : ''}`}
          >
            Features
          </a>
          <a 
            href="#how-it-works" 
            className={`nav-pill-link ${activeSection === 'how-it-works' ? 'is-active' : ''}`}
          >
            Workflow
          </a>
          <a 
            href="#contact" 
            className={`nav-pill-link ${activeSection === 'contact' ? 'is-active' : ''}`}
          >
            Contact
          </a>
        </nav>

        {/* Right CTA Actions */}
        <div className="nav-right-actions">
          <a 
            href="https://github.com/Niharikaca/mvss-installer/releases" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="nav-icon-link"
            title="GitHub Releases"
            aria-label="GitHub Releases"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>

          <a href="#download" className="nav-cta-button">
            <svg className="windows-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802"/>
            </svg>
            <span className="cta-label">Get MVSS</span>
            <svg className="cta-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="M12 5l7 7-7 7"></path>
            </svg>
          </a>

          {/* Mobile Hamburger Button */}
          <button 
            className={`nav-mobile-btn ${menuOpen ? 'is-active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="burger-slice slice-top"></span>
            <span className="burger-slice slice-bottom"></span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-sheet ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-sheet-inner">
          <nav className="mobile-nav-list">
            <a 
              href="#home" 
              className={`mobile-link ${activeSection === 'home' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>Home</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
            <a 
              href="#about" 
              className={`mobile-link ${activeSection === 'about' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>About Platform</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
            <a 
              href="#features" 
              className={`mobile-link ${activeSection === 'features' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>Analytical Features</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
            <a 
              href="#how-it-works" 
              className={`mobile-link ${activeSection === 'how-it-works' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>3-Step Workflow</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
            <a 
              href="#contact" 
              className={`mobile-link ${activeSection === 'contact' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>Contact & Support</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
          </nav>

          <div className="mobile-sheet-footer">
            <a 
              href="#download" 
              className="btn btn-mobile-download" 
              onClick={() => setMenuOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802"/>
              </svg>
              <span>Download {release.fileName}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
