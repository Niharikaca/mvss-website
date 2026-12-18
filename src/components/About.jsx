import React from 'react';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>Platform Overview</span>
          </div>
          <h2 className="section-title">Designed for scientific discovery, not programming hurdles.</h2>
          <p className="section-subtitle">
            While R provides the world’s most trusted statistical libraries, scripting syntax and package conflicts 
            often delay research. MVSS bridges this divide by delivering R’s computational power in a polished, zero-setup desktop application.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="about-grid">
          
          <div className="about-card">
            <div className="about-card-header">
              <div className="about-icon-container">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <span className="about-step-tag">Architecture</span>
            </div>
            <h3 className="about-card-title">Completely Self-Contained</h3>
            <p className="about-card-desc">
              MVSS bundles Portable R 4.6.2 and all pre-compiled analytical packages into a single installer targeting <code>C:\Program Files\MVSS</code>. It operates without altering system path variables or interfering with existing R versions.
            </p>
            <ul className="about-feature-list">
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Zero command-line interaction required</span>
              </li>
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Built using standard Inno Setup 6</span>
              </li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-card-header">
              <div className="about-icon-container">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <span className="about-step-tag">Privacy</span>
            </div>
            <h3 className="about-card-title">Air-Gapped Confidentiality</h3>
            <p className="about-card-desc">
              Clinical, epidemiological, and proprietary research datasets require absolute security. MVSS processes datasets strictly within your computer's local memory, never uploading rows to any external cloud service.
            </p>
            <ul className="about-feature-list">
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Zero telemetry or third-party trackers</span>
              </li>
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Full offline functionality with no Wi-Fi needed</span>
              </li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-card-header">
              <div className="about-icon-container">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
              <span className="about-step-tag">Standards</span>
            </div>
            <h3 className="about-card-title">Peer-Reviewed Accuracy</h3>
            <p className="about-card-desc">
              Every p-value, test statistic, confidence interval, and post-hoc correction follows established mathematical standards. Reports export directly into publication-ready Microsoft Word tables and vector charts.
            </p>
            <ul className="about-feature-list">
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Direct Flextable Word document exports</span>
              </li>
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>High-resolution ggplot2 graphical rendering</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Metric Ribbon */}
        <div className="about-metric-ribbon">
          <div className="metric-item">
            <div className="metric-top">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              <span className="metric-value">10+</span>
            </div>
            <span className="metric-caption">Statistical Test Families</span>
          </div>

          <div className="metric-divider"></div>

          <div className="metric-item">
            <div className="metric-top">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              <span className="metric-value">100%</span>
            </div>
            <span className="metric-caption">Offline & Air-Gapped</span>
          </div>

          <div className="metric-divider"></div>

          <div className="metric-item">
            <div className="metric-top">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect></svg>
              <span className="metric-value">x64</span>
            </div>
            <span className="metric-caption">Native Windows 64-Bit</span>
          </div>

          <div className="metric-divider"></div>

          <div className="metric-item">
            <div className="metric-top">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
              <span className="metric-value">Zero</span>
            </div>
            <span className="metric-caption">External Dependencies</span>
          </div>
        </div>

      </div>
    </section>
  );
}
