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
