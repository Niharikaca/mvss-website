import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        
        {/* Main Footer Row */}
        <div className="footer-top-grid">
          
          {/* Brand Info */}
          <div className="footer-col-brand">
            <div className="footer-brand-header">
              <img src="/MVSSCLOGO.svg" alt="MVSS — MV Statistical Solutions logo" width="32" height="32" className="footer-logo-img" />
              <div className="footer-brand-title-wrap">
                <span className="footer-brand-name">MVSS</span>
                <span className="footer-brand-badge">Academic Suite</span>
              </div>
            </div>
            <p className="footer-brand-lead">
              MV Statistical Solution is a reliable, standalone desktop platform designed for reproducible research, clinical trials, and academic data analysis.
            </p>
            <div className="footer-license-note">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              <span>100% Offline • Air-Gapped Privacy</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-col-links">
            <h4 className="footer-col-heading">Navigation</h4>
            <ul className="footer-nav-list">
              <li>
                <a href="#home">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#about">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>About Platform</span>
                </a>
              </li>
              <li>
                <a href="#features">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>Analytical Modules</span>
                </a>
              </li>
              <li>
                <a href="#how-it-works">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>3-Step Workflow</span>
                </a>
              </li>
              <li>
                <a href="#download">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>Download Windows Installer</span>
                </a>
              </li>
              <li>
                <a href="#contact">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  <span>Contact & Support</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Inquiries & Authorship */}
          <div className="footer-col-contact">
            <h4 className="footer-col-heading">Research & Academic Support</h4>
            <p className="footer-contact-text">
              For research inquiries, feedback, or academic collaborations, reach out directly to the authors:
            </p>
            <div className="footer-email-list">
              <a href="mailto:mavithats@gmail.com" className="contact-email-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <span>mavithats@gmail.com</span>
              </a>
              <a href="mailto:vasanthakumarisj@gmail.com" className="contact-email-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <span>vasanthakumarisj@gmail.com</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copy-text">
            <span>© 2026 Mavitha T S. All rights reserved.</span>
          </div>

          <div className="footer-credits-note">
            <span>Powered by R & R Shiny • Packaged with Inno Setup for 64-bit Windows</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
