"use client";

import React, { useState } from "react";

interface FormData {
  name: string;
  email: string;
  company: string;
  requirements: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    requirements: ""
  });
  
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  // Input Sanitizer - converts scripting elements to safe entities
  const sanitizeInput = (str: string): string => {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const requirements = formData.requirements.trim();

    // Intake Validation Checks
    if (!name || !email || !company || !requirements) {
      setErrorMessage("All fields are required. Please input all data.");
      return;
    }

    if (name.length < 2 || name.length > 80) {
      setErrorMessage("Name must be between 2 and 80 characters.");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage("Please enter a valid corporate email address.");
      return;
    }

    if (company.length < 2 || company.length > 100) {
      setErrorMessage("Company name must be between 2 and 100 characters.");
      return;
    }

    if (requirements.length < 10 || requirements.length > 2000) {
      setErrorMessage("Requirements summary must be between 10 and 2000 characters.");
      return;
    }

    // Sanitization step
    const sanitizedPayload = {
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      company: sanitizeInput(company),
      requirements: sanitizeInput(requirements)
    };

    // TODO(security): Connect to secure BFF gateway. Currently mock client submission.
    console.log("Secure Next.js Intake Payload Validated & Sanitized:", sanitizedPayload);

    // Trigger Success Modal
    setShowSuccessModal(true);
    
    // Clear Form Fields
    setFormData({
      name: "",
      email: "",
      company: "",
      requirements: ""
    });
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
  };

  return (
    <>
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info-wrap reveal active">
              <div>
                <span className="section-tag">GET IN TOUCH</span>
                <h2 className="section-title" style={{ marginBottom: "24px" }}>Let&apos;s Architect Your Solution</h2>
                <p style={{ marginBottom: "40px", maxWidth: "480px" }}>
                  Discuss your web architecture, API connections, database configuration, or cloud scaling plans with our technical directors.
                </p>
                
                <div className="contact-details">
                  {/* Phone */}
                  <div className="contact-item">
                    <div className="contact-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <div className="contact-text">
                      <h4>Telephone Call</h4>
                      <p>+91 98847 17488</p>
                    </div>
                  </div>
                  
                  {/* Email */}
                  <div className="contact-item">
                    <div className="contact-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <div className="contact-text">
                      <h4>Direct Email</h4>
                      <p>shiloh.digitaliz.com</p>
                    </div>
                  </div>
                  
                  {/* Address */}
                  <div className="contact-item">
                    <div className="contact-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div className="contact-text">
                      <h4>Head Office Address</h4>
                      <p>3-54A East West Street, Kannirajapuram, Kadaladi, Ramanathapuram, Tamilnadu-623135</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Stylized Mock Map */}
              <div className="map-container" aria-label="Corporate Head Office Map Visualizer">
                <svg className="map-svg" viewBox="0 0 800 400" fill="none">
                  <path d="M 0 50 L 800 50 M 0 150 L 800 150 M 0 250 L 800 250 M 0 350 L 800 350" stroke="rgba(255,255,255,0.03)" strokeWidth="1"></path>
                  <path d="M 100 0 L 100 400 M 300 0 L 300 400 M 500 0 L 500 400 M 700 0 L 700 400" stroke="rgba(255,255,255,0.03)" strokeWidth="1"></path>
                  
                  <path d="M 50 80 Q 250 20 400 180 T 750 300" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="2" strokeDasharray="5 5"></path>
                  <path d="M 150 320 Q 380 200 480 180 T 650 50" stroke="rgba(34, 211, 238, 0.15)" strokeWidth="2" strokeDasharray="5 5"></path>
                  
                  <g className="map-pulse">
                    <circle cx="400" cy="180" r="45" fill="none" stroke="var(--primary-cyan)" strokeWidth="1" opacity="0.25"></circle>
                    <circle cx="400" cy="180" r="25" fill="none" stroke="var(--primary-cyan)" strokeWidth="1.5" opacity="0.45"></circle>
                  </g>
                  <g className="map-marker">
                    <circle cx="400" cy="180" r="10" fill="var(--primary-cyan)"></circle>
                    <circle cx="400" cy="180" r="4" fill="#ffffff"></circle>
                  </g>
                  <text x="400" y="210" fill="var(--text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="var(--font-heading)">SHILOH HQ</text>
                </svg>
              </div>
            </div>
            
            {/* Glassmorphism Form container */}
            <div className="glass-panel contact-form reveal active delay-2">
              <h3 style={{ fontSize: "22px", marginBottom: "24px" }}>Project Intake Form</h3>
              
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="clientName" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="clientName"
                    name="name"
                    className="form-input"
                    placeholder="e.g. Michael Jordan"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="clientEmail" className="form-label">Corporate Email</label>
                    <input
                      type="email"
                      id="clientEmail"
                      name="email"
                      className="form-input"
                      placeholder="e.g. name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="clientCompany" className="form-label">Company Name</label>
                    <input
                      type="text"
                      id="clientCompany"
                      name="company"
                      className="form-input"
                      placeholder="e.g. Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="projectReq" className="form-label">Project Requirements</label>
                  <textarea
                    id="projectReq"
                    name="requirements"
                    className="form-input"
                    placeholder="Please outline your technical needs, timeline, and scope parameters..."
                    value={formData.requirements}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                {errorMessage && (
                  <div style={{ color: "#ef4444", fontSize: "13px", marginBottom: "15px", fontWeight: 500 }}>
                    {errorMessage}
                  </div>
                )}
                
                <button type="submit" className="btn btn-primary btn-submit">
                  <span>Submit Requirements</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Success Confirmation Modal */}
      <div className={`modal-overlay ${showSuccessModal ? "open" : ""}`} id="successModalOverlay">
        <div className="modal-card glass-panel">
          <div className="modal-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3>Transmission Successful</h3>
          <p>
            Your requirements have been securely logged. A Technical Solutions Director will review your specifications and reply via email within 12 hours.
          </p>
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleModalClose}>
            Acknowledge
          </button>
        </div>
      </div>
    </>
  );
}
