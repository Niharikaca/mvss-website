import React from 'react';

const steps = [
  {
    step: '01',
    phase: 'Deployment',
    title: 'Download & Install',
    detail: 'Run MVSS-Setup-1.0.1.exe. Inno Setup silently places Portable R 4.6.2 and all dependencies into C:\\Program Files\\MVSS without requiring elevated system environment paths.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
    )
  },
  {
    step: '02',
    phase: 'Activation',
    title: 'Launch & Import Data',
    detail: 'Open MVSS from the Start Menu. An air-gapped server initiates at http://127.0.0.1:4242. Upload multi-sheet Excel workbooks, load CSVs, or enter raw experimental data directly in the grid.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polygon points="10 8 16 12 10 16 10 8"></polygon>
      </svg>
    )
  },
  {
    step: '03',
    phase: 'Calculation',
    title: 'Analyze & Export',
    detail: 'Select your statistical model from the top navigation. Review reactive p-values, confidence intervals, and normality tests, then export formatted Word documents and high-resolution plots.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
      </svg>
    )
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 14 10"></polyline>
            </svg>
            <span>Standard Workflow</span>
          </div>
          <h2 className="section-title">From installer to publication in three steps.</h2>
          <p className="section-subtitle">
            Engineered for frictionless research velocity — no package management or scripting knowledge needed.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="workflow-grid">
          {steps.map((st, i) => (
            <div key={i} className="workflow-card">
              <div className="workflow-card-header">
                <div className="workflow-step-badge">{st.step}</div>
                <div className="workflow-icon-wrap">{st.icon}</div>
              </div>

              <div className="workflow-phase-tag">{st.phase}</div>
              <h3 className="workflow-card-title">{st.title}</h3>
              <p className="workflow-card-desc">{st.detail}</p>
            </div>
          ))}
        </div>

        {/* Info Callout Box */}
        <div className="workflow-callout-banner">
          <div className="callout-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </div>
          <div className="callout-text">
            <strong>Localhost Execution & Clean Termination:</strong> MVSS operates locally via <code>http://127.0.0.1:4242</code>. Closing your browser tab does not terminate the engine. To safely shut down the background R process, choose <strong>Stop MVSS</strong> from your Windows Start Menu.
          </div>
        </div>

      </div>
    </section>
  );
}
