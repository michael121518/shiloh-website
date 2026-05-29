"use client";

import React, { useState } from "react";

interface FilterOption {
  label: string;
  value: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tag: string;
  linesColor: string;
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [fadeGrid, setFadeGrid] = useState<boolean>(false);

  const handleFilterClick = (filter: string) => {
    setFadeGrid(true);
    setTimeout(() => {
      setActiveFilter(filter);
      setFadeGrid(false);
    }, 250);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filterOptions: FilterOption[] = [
    { label: "All Systems", value: "all" },
    { label: "Web Apps", value: "web-apps" },
    { label: "Automations", value: "automations" },
    { label: "Cloud/Backend", value: "backend" },
    { label: "Enterprise", value: "enterprise" },
  ];

  const projects: Project[] = [
    {
      id: "proj-1",
      title: "Nexis Control Console",
      description: "A premium React/Next.js dashboard monitoring server-node load, real-time database transactions, and data pipeline throughput.",
      category: "web-apps",
      tag: "SaaS Dashboard",
      linesColor: "blue"
    },
    {
      id: "proj-2",
      title: "SyncHub Integration Engine",
      description: "Robust multi-source API synchronizer processing over 850k requests per hour with automatic failure retries and event triggers.",
      category: "automations",
      tag: "Automation",
      linesColor: "cyan"
    },
    {
      id: "proj-3",
      title: "Orion Distributed Backend",
      description: "Scalable Dockerized backend service utilizing Node.js microservices and Redis caching. Deployed across multi-region AWS environments.",
      category: "backend",
      tag: "Cloud & DB",
      linesColor: "blue"
    },
    {
      id: "proj-4",
      title: "Aegis Business Suite",
      description: "Corporate management system facilitating secure role-based controls, data partitioning, and secure transaction tracking modules.",
      category: "enterprise",
      tag: "Enterprise ERP",
      linesColor: "cyan"
    }
  ];

  const renderProjectMock = (id: string) => {
    switch (id) {
      case "proj-1":
        // Nexis Dashboard: Circular load chart and mini graph
        return (
          <div style={{ width: "90%", height: "80%", display: "flex", flexDirection: "column", gap: "12px", background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "8px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace" }}>NEXIS MON-1</span>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }}></span>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", flex: 1 }}>
              <svg width="48" height="48" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--primary-cyan)" strokeWidth="3" strokeDasharray="75 25" strokeDashoffset="25" />
                <text x="18" y="20.5" textAnchor="middle" fill="var(--text-primary)" fontSize="7" fontWeight="bold" fontFamily="var(--font-heading)">75%</text>
              </svg>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ height: "4px", width: "80%", borderRadius: "2px", background: "rgba(255,255,255,0.08)" }}></div>
                <div style={{ height: "4px", width: "50%", borderRadius: "2px", background: "rgba(255,255,255,0.08)" }}></div>
                <div style={{ height: "4px", width: "65%", borderRadius: "2px", background: "var(--primary-cyan)" }}></div>
              </div>
            </div>
          </div>
        );
      case "proj-2":
        // SyncHub Pipeline: Interconnected dots and active pipelines
        return (
          <div style={{ width: "90%", height: "80%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "16px" }}>
            <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace" }}>SYNCHUB BUS RUNTIME</span>
            <svg width="100%" height="45" viewBox="0 0 200 45" style={{ overflow: "visible" }}>
              <circle cx="20" cy="22" r="12" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <circle cx="20" cy="22" r="4" fill="var(--primary-purple)" />
              
              <path d="M32,22 L88,22" stroke="var(--primary-purple)" strokeWidth="2" strokeDasharray="4 4" />
              
              <circle cx="100" cy="22" r="12" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <circle cx="100" cy="22" r="5" fill="var(--primary-cyan)" />
              
              <path d="M112,22 L168,22" stroke="var(--primary-cyan)" strokeWidth="2" strokeDasharray="4 4" />
              
              <circle cx="180" cy="22" r="12" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <circle cx="180" cy="22" r="4" fill="var(--primary-blue)" />
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "var(--text-muted)", fontFamily: "monospace" }}>
              <span>IN (REST)</span>
              <span>BROKER</span>
              <span>OUT (WS)</span>
            </div>
          </div>
        );
      case "proj-3":
        // Orion Backend: Container load indicators
        return (
          <div style={{ width: "90%", height: "80%", display: "flex", flexDirection: "column", gap: "10px", background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace" }}>
              <span>ORION CLUSTERS</span>
              <span>3 NODES</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1, justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "9px", fontFamily: "monospace", width: "24px", color: "var(--text-secondary)" }}>N-1</span>
                <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "85%", background: "var(--primary-blue)" }}></div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "9px", fontFamily: "monospace", width: "24px", color: "var(--text-secondary)" }}>N-2</span>
                <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "40%", background: "var(--primary-blue)", opacity: 0.7 }}></div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "9px", fontFamily: "monospace", width: "24px", color: "var(--text-secondary)" }}>N-3</span>
                <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "65%", background: "var(--primary-blue)", opacity: 0.9 }}></div>
                </div>
              </div>
            </div>
          </div>
        );
      case "proj-4":
      default:
        // Aegis Suite: Database rows / check listings
        return (
          <div style={{ width: "90%", height: "80%", display: "flex", flexDirection: "column", gap: "8px", background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "6px" }}>
              <span>AEGIS SECURE DB</span>
              <span>SSL OK</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1, justifyContent: "center" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary-cyan)" }}></span>
                  <span style={{ fontSize: "9.5px", color: "var(--text-secondary)", fontFamily: "monospace" }}>usr-token-auth</span>
                </div>
                <span style={{ fontSize: "9px", color: "#22c55e", background: "rgba(34, 197, 94, 0.08)", padding: "1px 4px", borderRadius: "4px", fontFamily: "monospace" }}>PASS</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary-cyan)" }}></span>
                  <span style={{ fontSize: "9.5px", color: "var(--text-secondary)", fontFamily: "monospace" }}>data-encryption</span>
                </div>
                <span style={{ fontSize: "9px", color: "#22c55e", background: "rgba(34, 197, 94, 0.08)", padding: "1px 4px", borderRadius: "4px", fontFamily: "monospace" }}>PASS</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary-cyan)" }}></span>
                  <span style={{ fontSize: "9.5px", color: "var(--text-secondary)", fontFamily: "monospace" }}>rate-limiter</span>
                </div>
                <span style={{ fontSize: "9px", color: "#22c55e", background: "rgba(34, 197, 94, 0.08)", padding: "1px 4px", borderRadius: "4px", fontFamily: "monospace" }}>PASS</span>
              </div>
            </div>
          </div>
        );
    }
  };

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="section" id="portfolio">
      <div className="container">
        <div className="section-title-wrap reveal active">
          <span className="section-tag">OUR PROJECTS</span>
          <h2 className="section-title">Case Studies &amp; Product Showcases</h2>
          <p className="section-desc">Explore a selection of premium cloud systems, interactive dashboards, and automations we have deployed.</p>
        </div>
        
        {/* Category Filters */}
        <div className="portfolio-filter-wrap reveal active">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              className={`filter-btn ${activeFilter === opt.value ? "active" : ""}`}
              onClick={() => handleFilterClick(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        
        <div 
          className="portfolio-grid" 
          id="portfolioGrid"
          style={{ opacity: fadeGrid ? 0.3 : 1 }}
        >
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className={`project-card glass-panel card-glow-track reveal active delay-${idx % 3}`}
            >
              <div className="project-img-box">
                <span className="project-tag">{project.tag}</span>
                <div className="project-img-mock" aria-hidden="true">
                  {renderProjectMock(project.id)}
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  href="#contact"
                  className="project-link"
                  onClick={(e) => handleLinkClick(e, "contact")}
                >
                  Request Demo 
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
