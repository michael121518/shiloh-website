"use client";

import React, { useEffect, useState, useRef } from "react";

interface Counts {
  projects: number;
  clients: number;
  apis: number;
  workflows: number;
}

export default function About() {
  const [counts, setCounts] = useState<Counts>({
    projects: 0,
    clients: 0,
    apis: 0,
    workflows: 0,
  });
  
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);

  useEffect(() => {
    const targets = {
      projects: 250,
      clients: 80,
      apis: 500,
      workflows: 1200,
    };

    const animateCounters = () => {
      const duration = 2000; // 2 seconds
      const steps = 50;
      const stepDuration = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        setCounts({
          projects: Math.min(Math.ceil((targets.projects / steps) * step), targets.projects),
          clients: Math.min(Math.ceil((targets.clients / steps) * step), targets.clients),
          apis: Math.min(Math.ceil((targets.apis / steps) * step), targets.apis),
          workflows: Math.min(Math.ceil((targets.workflows / steps) * step), targets.workflows),
        });

        if (step >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    };

    const currentSection = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          animateCounters();
          setHasAnimated(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [hasAnimated]);

  return (
    <section className="section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-visual reveal active">
            <div className="about-img-wrapper">
              <div className="about-img-mock">
                {/* Timeline & Growth Vector Graphics Mock */}
                <div className="about-timeline-visual">
                  <div className="about-tl-item">
                    <div className="about-tl-dot" aria-hidden="true"></div>
                    <div className="about-tl-content">
                      <h4>2022 - Research &amp; Foundation</h4>
                      <p>Established core technology stacks and proprietary automation micro-engines.</p>
                    </div>
                  </div>
                  <div className="about-tl-item">
                    <div className="about-tl-dot" aria-hidden="true"></div>
                    <div className="about-tl-content">
                      <h4>2024 - Scaling Enterprise Integration</h4>
                      <p>Expanded to Cloud backend orchestration, serving global SaaS operators.</p>
                    </div>
                  </div>
                  <div className="about-tl-item">
                    <div className="about-tl-dot" aria-hidden="true"></div>
                    <div className="about-tl-content">
                      <h4>2026 - Digital Transformation Era</h4>
                      <p>Pioneering full-suite automated enterprise applications with robust security.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-content reveal active">
            <span className="section-tag">WHO WE ARE</span>
            <h2 className="section-title">Pioneering Enterprise IT Innovations &amp; Custom Software</h2>
            <p style={{ marginBottom: "24px" }}>
              At Shiloh Digital Private Limited, we bridge the gap between complex software infrastructure and business efficiency. We are dedicated to providing state-of-the-art backend systems, dashboard control panels, and cloud engineering tailored to custom business workflows.
            </p>
            <p>
              Our commitment is centered on security, scalability, and performance, ensuring that our systems run fail-safe under enterprise-scale pressure. We empower organizations by automating manual friction points and establishing stable microservice connections.
            </p>
            
            {/* Statistics Counter Grid */}
            <div className="stats-grid">
              <div className="stat-card glass-panel card-glow-track">
                <div className="stat-number">{counts.projects}+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-card glass-panel card-glow-track">
                <div className="stat-number">{counts.clients}+</div>
                <div className="stat-label">Clients Served</div>
              </div>
              <div className="stat-card glass-panel card-glow-track">
                <div className="stat-number">{counts.apis}+</div>
                <div className="stat-label">API Integrations</div>
              </div>
              <div className="stat-card glass-panel card-glow-track">
                <div className="stat-number">{counts.workflows}+</div>
                <div className="stat-label">Automation Workflows</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
