"use client";

import React, { useEffect } from "react";

interface StepItem {
  num: number;
  title: string;
  description: string;
}

export default function Process() {
  useEffect(() => {
    const processSteps = document.querySelectorAll(".process-step");
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -40% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    }, observerOptions);

    processSteps.forEach((step) => observer.observe(step));

    return () => {
      processSteps.forEach((step) => observer.unobserve(step));
    };
  }, []);

  const steps: StepItem[] = [
    {
      num: 1,
      title: "Requirement Analysis",
      description: "Deep consultation sessions to detail functional specifications, integration mappings, scale indicators, and data models."
    },
    {
      num: 2,
      title: "System Design & Planning",
      description: "Drafting system architecture schemas, data flow models, database entities, security perimeters, and performance indices."
    },
    {
      num: 3,
      title: "Development Phase",
      description: "Clean code compilation using framework configurations, isolated sandbox parameters, and structured commit protocols."
    },
    {
      num: 4,
      title: "Testing & QA",
      description: "Performing secure code audits, unit coverage, and penetration checking (XSS/SQLi) alongside speed optimizations."
    },
    {
      num: 5,
      title: "Deployment",
      description: "Zero-downtime micro-release setup via Docker containers, secure DNS configurations, and continuous delivery parameters."
    },
    {
      num: 6,
      title: "Support & Iteration",
      description: "24/7 server health verification, performance auditing logs, security patching, and scaling resources as needs multiply."
    }
  ];

  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-title-wrap reveal active">
          <span className="section-tag">OUR WORKFLOW</span>
          <h2 className="section-title">The Engineering Execution Cycle</h2>
          <p className="section-desc">We follow a structured phase delivery process to build high-performance software systems.</p>
        </div>
        
        <div className="process-timeline">
          {steps.map((step) => (
            <div className="process-step reveal active" key={step.num}>
              <div className="process-number">{step.num}</div>
              <div className="process-content-box glass-panel">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
