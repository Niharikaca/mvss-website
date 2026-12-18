import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(formData.subject || 'MVSS Inquiry');
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:mavithats@gmail.com?cc=vasanthakumarisj@gmail.com&subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <div className="section-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">Questions, feedback, or research support?</h2>
          <p className="section-subtitle">
            Reach out directly to the MVSS authors for academic collaborations, bug reports, or installation assistance.
          </p>
        </div>

        <div className="contact-grid">
          {/* Direct Email Cards */}
          <div className="contact-info-panel">
            <h3 className="contact-panel-heading">Direct Contact</h3>
            <p className="contact-panel-desc">
              Prefer email? Write directly to our team and we will get back to you as soon as possible.
            </p>

            <div className="contact-cards-stack">
              <a href="mailto:mavithats@gmail.com" className="contact-direct-card">
                <div className="contact-card-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-role">Primary Author & Support</span>
                  <span className="contact-card-email">mavithats@gmail.com</span>
                </div>
              </a>

              <a href="mailto:vasanthakumarisj@gmail.com" className="contact-direct-card">
                <div className="contact-card-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-role">Academic & Research Support</span>
                  <span className="contact-card-email">vasanthakumarisj@gmail.com</span>
                </div>
              </a>
            </div>

            <div className="contact-tip-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <span>
                Reporting a startup issue? Include your log files from <code>%LOCALAPPDATA%\MVSS\logs</code> for faster help.
              </span>
            </div>
          </div>

          {/* Quick Message Form */}
          <form className="contact-form-card" onSubmit={handleSubmit}>
            <h3 className="contact-panel-heading">Send a Message</h3>
            <div className="contact-form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Dr. / Researcher Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@university.edu"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="e.g. Research collaboration, installation question"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="Write your question or feedback here..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-contact-submit">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
              <span>Send via Email App</span>
            </button>

            {submitted && (
              <p className="contact-form-status">
                Your email app has been opened with your message ready to send.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
