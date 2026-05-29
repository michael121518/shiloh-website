"use client";

import React from "react";

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function WhyChooseUs() {
  const features: FeatureItem[] = [
    {
      title: "Scalable Solutions",
      description: "Designed using modular microservice architectures that grow effortlessly alongside your transactional volume.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 6l-9.5 9.5-5-5L1 18"></path>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      )
    },
    {
      title: "Secure Architecture",
      description: "Built with modern security paradigms. We run scanners to prevent SQL Injection and Cross-Site Scripting (XSS) at the foundational code level.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      )
    },
    {
      title: "Fast Delivery",
      description: "Leveraging Agile sprint tracking and continuous delivery pipelines to roll out code iterations rapidly without quality loss.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      )
    },
    {
      title: "Automation Expertise",
      description: "Removing manual bottlenecks by writing custom scripting engines, chronometer tasks, and background message processors.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      )
    },
    {
      title: "Enterprise Grade Systems",
      description: "Engineered for mission-critical operations with redundant nodes, database indexing optimization, and structured logging capabilities.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
          <line x1="7" y1="2" x2="7" y2="22"></line>
          <line x1="17" y1="2" x2="17" y2="22"></line>
          <line x1="2" y1="12" x2="22" y2="12"></line>
        </svg>
      )
    },
    {
      title: "Reliable Support",
      description: "Committed SLA structures, dedicated DevOps monitoring, and proactive software maintenance to prevent system downtime.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="section" id="why-choose">
      <div className="container">
        <div className="section-title-wrap reveal active">
          <span className="section-tag">WHY SHILOH</span>
          <h2 className="section-title">Built For Performance &amp; Security</h2>
          <p className="section-desc">We apply engineering discipline to software development, ensuring systems remain robust, scalable, and fail-safe.</p>
        </div>
        
        <div className="choose-grid">
          {features.map((feat, idx) => (
            <div className={`choose-card glass-panel card-glow-track reveal active delay-${idx % 3}`} key={idx}>
              <div className="choose-icon" aria-hidden="true">
                {feat.icon}
              </div>
              <div className="choose-text">
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
