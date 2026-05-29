"use client";

import React from "react";

export default function Hero() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero section" id="hero">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <div className="container hero-content-grid">
        <div className="hero-info reveal active">
          <div className="hero-badge">
            <span className="hero-badge-pulse" aria-hidden="true"></span>
            Enterprise Software &amp; IT Automation
          </div>
          <h1 className="hero-headline">
            Transforming Businesses Through <span>Smart Digital Solutions</span>
          </h1>
          <p className="hero-subheading">
            We build high-performance custom web applications, complex API integrations, and robust cloud-based software that accelerate enterprise-grade digital transformation.
          </p>
          <div className="hero-actions">
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={(e) => handleLinkClick(e, "contact")}
            >
              <span>Get Started</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a
              href="#services"
              className="btn btn-secondary"
              onClick={(e) => handleLinkClick(e, "services")}
            >
              Our Services
            </a>
          </div>
        </div>
        
        <div className="hero-visual reveal active delay-2">
          <div className="hero-mockup-wrapper">
            {/* 3D Glass Dashboard / Code Visual */}
            <div className="hero-mockup-main">
              <div className="mockup-header" aria-hidden="true">
                <span className="dot-btn red"></span>
                <span className="dot-btn yellow"></span>
                <span className="dot-btn green"></span>
                <span className="mockup-tab">shiloh-service.ts</span>
              </div>
              <div className="mockup-body">
                <p className="code-comment">{"// Technical Architecture Solution"}</p>
                <p><span className="code-keyword">import</span> {'{ database }'} <span className="code-keyword">from</span> <span className="code-string">&quot;./db/client&quot;</span>;</p>
                <p><span className="code-keyword">import</span> {'{ broker }'} <span className="code-keyword">from</span> <span className="code-string">&quot;./queue/kafka&quot;</span>;</p>
                <p>&nbsp;</p>
                <p><span className="code-keyword">export async function</span> <span className="code-function">initIntegration</span>() {'{'}</p>
                <p>&nbsp;&nbsp;<span className="code-keyword">const</span> metrics = <span className="code-keyword">await</span> database.metrics.sync();</p>
                <p>&nbsp;&nbsp;<span className="code-keyword">if</span> (metrics.throughput &gt; 99.8) {'{'}</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;broker.emit(<span className="code-string">&quot;scale-service-nodes&quot;</span>, {'{ active: true }'});</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;console.log(<span className="code-string">&quot;System health: OPTIMAL&quot;</span>);</p>
                <p>&nbsp;&nbsp;{'}'}</p>
                <p>{'}'}</p>
              </div>
            </div>
            
            {/* Float Card 1: API Throughput Metrics */}
            <div className="floating-card float-card-1 glass-panel">
              <div style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.05em" }}>SYSTEM HEALTH</div>
              <div style={{ fontSize: "16px", fontWeight: 700, marginTop: "2px", color: "var(--primary-cyan)", display: "flex", alignItems: "center", gap: "6px" }}>
                <span>99.98%</span>
                <span style={{ fontSize: "11px", color: "#22c55e", fontWeight: 500 }}>+0.02%</span>
              </div>
              <svg width="100" height="24" viewBox="0 0 100 24" style={{ marginTop: "8px", overflow: "visible" }} aria-hidden="true">
                <path
                  d="M0,18 Q15,8 30,14 T60,6 T90,12 L100,8"
                  fill="none"
                  stroke="var(--primary-cyan)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M0,18 Q15,8 30,14 T60,6 T90,12 L100,8 L100,24 L0,24 Z"
                  fill="url(#card-glow-grad)"
                  opacity="0.15"
                />
                <defs>
                  <linearGradient id="card-glow-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary-cyan)" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            {/* Float Card 2: Workflows Running */}
            <div className="floating-card float-card-2 glass-panel">
              <div style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.05em" }}>INTEGRATIONS</div>
              <div style={{ fontSize: "18px", fontWeight: 800, marginTop: "2px", color: "var(--primary-purple)" }}>850k / hr</div>
              <div style={{ display: "flex", gap: "4px", marginTop: "8px", alignItems: "flex-end" }} aria-hidden="true">
                <div style={{ height: "14px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)", opacity: 0.3 }}></div>
                <div style={{ height: "18px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)", opacity: 0.5 }}></div>
                <div style={{ height: "12px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)", opacity: 0.4 }}></div>
                <div style={{ height: "22px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)" }}></div>
                <div style={{ height: "16px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)", opacity: 0.7 }}></div>
                <div style={{ height: "20px", width: "4px", borderRadius: "10px", background: "var(--primary-purple)", opacity: 0.9 }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
