import React from 'react';
import { useLatestRelease } from '../hooks/useLatestRelease';

export default function Download() {
  const release = useLatestRelease();
  const displayVersion = release.version.replace(/^v/i, '');

  return (
    <section id="download" className="section-padding">
      <div className="container">

        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Windows Download</span>
          </div>
          <h2 className="section-title">Download MVSS</h2>
          <p className="section-subtitle">
            One-click standalone installer for Windows 10 &amp; 11 (64-bit). Ready to use offline.
          </p>
        </div>

        {/* Central Download Card */}
        <div className="download-box">
          <div className="download-release-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 14 14"></polyline>
            </svg>
            <span>Version {displayVersion} • 64-bit Windows</span>
          </div>

          <h3 className="download-box-heading">MVSS Desktop Installer</h3>
          <p className="download-box-lead">
            Includes Portable R 4.6.2 and all statistical packages—no extra setup needed.
          </p>

          <div className="download-cta-block">
            <a
              href={release.downloadUrl}
              download={release.fileName}
              className="btn btn-download-primary"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Download {release.fileName}</span>
            </a>
          </div>

          {/* Clean 3-item summary strip */}
          <div className="download-highlights">
            <div className="download-highlight-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Windows 10 / 11 (64-bit)</span>
            </div>
            <div className="download-highlight-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>100% Offline Ready</span>
            </div>
            <div className="download-highlight-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>No R Setup Required</span>
            </div>
          </div>

          {/* Simple 3-step footer inside card */}
          <div className="download-steps-bar">
            <div className="download-step-item">
              <span className="download-step-num">1</span>
              <span>Run <code>{release.fileName}</code></span>
            </div>
            <div className="download-step-item">
              <span className="download-step-num">2</span>
              <span>Open <strong>MVSS</strong> from Start Menu</span>
            </div>
            <div className="download-step-item">
              <span className="download-step-num">3</span>
              <span>Use <strong>Stop MVSS</strong> to exit safely</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
