import React from 'react';

const features = [
  {
    category: 'Data Management',
    title: 'Interactive Spreadsheet & Multi-Sheet Upload',
    description: 'Upload Excel (.xlsx, .xls) files with dynamic sheet switching or raw CSV files. Edit cells in an interactive handsontable grid, add or delete rows and columns, apply group filters, and view automated summary statistics.',
    tags: ['Excel & CSV Import', 'In-Grid Editing'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="3" y1="15" x2="21" y2="15"></line>
        <line x1="9" y1="3" x2="9" y2="21"></line>
        <line x1="15" y1="3" x2="15" y2="21"></line>
      </svg>
    )
  },
  {
    category: 'Hypothesis Testing',
    title: 'Parametric Student’s t-Tests',
    description: 'Execute One-Sample, Two Independent Sample, and Paired t-tests. Automatically computes 95% confidence intervals, Cohen’s d effect sizes, mean differences, standard errors, and verification checks.',
    tags: ["Cohen's d Effect Size", '95% Confidence Intervals'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h16"></path>
        <path d="M7 20V12"></path>
        <path d="M17 20V6"></path>
        <path d="M12 20v-5"></path>
        <circle cx="17" cy="6" r="2"></circle>
        <circle cx="7" cy="12" r="2"></circle>
      </svg>
    )
  },
  {
    category: 'Group Comparisons',
    title: 'One-Way & Two-Way ANOVA',
    description: 'Perform One-Way ANOVA across distinct group factors or repeated measurement variables, and Two-Way ANOVA (single value per cell and repeated measurements) with post-hoc pairwise multiple comparisons.',
    tags: ['Repeated Measures', 'Post-Hoc Pairwise Tests'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="18" r="3"></circle>
        <circle cx="18" cy="18" r="3"></circle>
        <circle cx="12" cy="6" r="3"></circle>
        <path d="M8.5 16l2-7"></path>
        <path d="M15.5 16l-2-7"></path>
      </svg>
    )
  },
  {
    category: 'Normality Diagnostics',
    title: 'Distribution Analysis & Curves',
    description: 'Validate parametric distribution assumptions using the Anderson-Darling test (ad.test), skewness, and kurtosis metrics, accompanied by empirical distribution histograms with fitted normal curve overlays.',
    tags: ['Anderson-Darling Test', 'Normal Curve Fit'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h18"></path>
        <path d="M3 19c4 0 6-13 9-13s5 13 9 13"></path>
        <line x1="12" y1="6" x2="12" y2="20" strokeDasharray="2 2"></line>
      </svg>
    )
  },
  {
    category: 'Predictive Modeling',
    title: 'Correlation & Regression Suite',
    description: 'Compute Pearson and Spearman correlation matrices with color-coded correlograms. Fit linear regression models and binary logistic regression with ROC curves and AUC classification performance.',
    tags: ['Correlograms', 'Logistic & ROC Curves'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
        <polyline points="16 7 22 7 22 13"></polyline>
        <circle cx="5" cy="14" r="1.5" fill="currentColor"></circle>
        <circle cx="11" cy="13" r="1.5" fill="currentColor"></circle>
        <circle cx="18" cy="9" r="1.5" fill="currentColor"></circle>
      </svg>
    )
  },
  {
    category: 'Study Planning',
    title: 'Sample Size & Sampling Allocator',
    description: 'Calculate scientifically powered sample sizes for clinical trials, surveys, and observational studies. Generate randomized sampling sequences for experimental participant allocations.',
    tags: ['Power Estimation', 'Random Allocations'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <circle cx="12" cy="12" r="6"></circle>
        <circle cx="12" cy="12" r="2"></circle>
        <line x1="12" y1="2" x2="12" y2="4"></line>
        <line x1="12" y1="20" x2="12" y2="22"></line>
        <line x1="2" y1="12" x2="4" y2="12"></line>
        <line x1="20" y1="12" x2="22" y2="12"></line>
      </svg>
    )
  },
  {
    category: 'Categorical Analysis',
    title: 'Chi-Square & Univariate Frequencies',
    description: 'Execute Chi-Square tests of independence on cross-tabulated contingency tables and generate detailed univariate frequency distribution tables with exact counts and proportions.',
    tags: ['Contingency Tables', 'Frequency Proportions'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <path d="M9 4v16"></path>
        <path d="M4 10h18"></path>
      </svg>
    )
  },
  {
    category: 'Report Generation',
    title: 'Publication-Ready Flextable Exports',
    description: 'Generate structured tables for direct export into Microsoft Word (.docx) files using Flextable and Officer, and produce publication-ready vector and high-resolution raster visualizations.',
    tags: ['Word (.docx) Tables', 'High-Res ggplot2'],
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

export default function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span>Core Analytical Engine</span>
          </div>
          <h2 className="section-title">Built-in modules for rigorous research workflows.</h2>
          <p className="section-subtitle">
            Every feature is backed by standard R computational models, ensuring total mathematical consistency from initial exploratory tables to peer-reviewed publications.
          </p>
        </div>

        {/* 8 Features Grid */}
        <div className="features-grid">
          {features.map((item, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-card-top">
                <div className="feature-icon-badge">{item.icon}</div>
                <span className="feature-category-tag">{item.category}</span>
              </div>

              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-description">{item.description}</p>

              <div className="feature-tags-group">
                {item.tags.map((tg, tIdx) => (
                  <span key={tIdx} className="feature-micro-tag">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{tg}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
