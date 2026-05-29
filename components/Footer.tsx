"use client";

import React from "react";

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" aria-hidden="true">
              <div className="logo-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="6" y1="3" x2="6" y2="15"></line>
                  <circle cx="18" cy="6" r="3" fill="currentColor"></circle>
                  <circle cx="6" cy="18" r="3" fill="currentColor"></circle>
                  <path d="M18 9a9 9 0 0 1-9 9"></path>
                </svg>
              </div>
              <div className="logo-text">Shiloh<span>Digital</span></div>
            </div>
            <p>Innovative enterprise software development and secure IT solutions engineering designed to scale.</p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn Profile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter Profile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub Repository">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, "services")}>Web Applications</a></li>
              <li><a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, "services")}>API Integrations</a></li>
              <li><a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, "services")}>Automation Systems</a></li>
              <li><a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, "services")}>Cloud Solutions</a></li>
              <li><a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, "services")}>Enterprise Security</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, "about")}>About Company</a></li>
              <li><a href="#why-choose" className="footer-link" onClick={(e) => handleLinkClick(e, "why-choose")}>Why Choose Us</a></li>
              <li><a href="#portfolio" className="footer-link" onClick={(e) => handleLinkClick(e, "portfolio")}>Case Studies</a></li>
              <li><a href="#process" className="footer-link" onClick={(e) => handleLinkClick(e, "process")}>Our Workflow</a></li>
              <li><a href="#contact" className="footer-link" onClick={(e) => handleLinkClick(e, "contact")}>Contact Desk</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, "about")}>Terms of Service</a></li>
              <li><a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, "about")}>Privacy Policy</a></li>
              <li><a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, "about")}>Cookie Preferences</a></li>
              <li><a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, "about")}>SLA Guarantee</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">© 2026 Shiloh Digital Private Limited. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#about" onClick={(e) => handleLinkClick(e, "about")}>ISO 27001 Certified</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, "about")}>GDPR Compliant</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
