import React from 'react';
import { useLatestRelease } from '../hooks/useLatestRelease';

export default function Hero() {
  const release = useLatestRelease();

  return (
    <section id="home" className="hero">
      <div className="hero-ambient-glow" aria-hidden="true"></div>

      <div className="container hero-container">
        <div className="section-eyebrow">
          <span>MVSS • MV Statistical Solution</span>
        </div>

        {/* Hero Title */}
        <h1 className="hero-title">
          Simple, accurate <br className="hero-break" />
          <span className="hero-title-highlight">statistical analysis</span> on your desktop.
        </h1>

        {/* Hero Description */}
        <p className="hero-description">
          MVSS makes research data analysis fast and effortless. Powered by R, it lets you
          run t-tests, ANOVA, regression, charts, and sample size calculations—100% offline,
          with no coding or setup required.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions">
          <a href="#download" className="btn btn-hero-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802"/>
            </svg>
            <span>Download for Windows</span>
            <span className="btn-version-badge">{release.version}</span>
            <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="M12 5l7 7-7 7"></path>
            </svg>
          </a>

          <a href="#features" className="btn btn-hero-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span>Explore Modules</span>
          </a>
        </div>

        {/* Subtle Scroll Cue */}
        <a href="#about" className="hero-scroll-hint" aria-label="Scroll down to About section">
          <span className="scroll-dot"></span>
        </a>
      </div>
    </section>
  );
}
