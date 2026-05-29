import React from "react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
  path: React.ReactNode;
  dot?: boolean;
}

export default function Technologies() {
  const techList: TechItem[] = [
    { name: "React", icon: <circle cx="12" cy="12" r="10"></circle>, path: <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20 M2 12h20"></path> },
    { name: "Next.js", icon: <path d="M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5"></path>, path: null },
    { name: "Node.js", icon: <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v6l4 2"></path>, path: null },
    { name: "Python", icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>, path: null },
    { name: "PostgreSQL", icon: <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>, path: <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path> },
    { name: "Docker", icon: <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>, path: <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>, dot: true },
    { name: "AWS", icon: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>, path: null },
    { name: "REST APIs", icon: <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>, path: <line x1="4" y1="22" x2="4" y2="15"></line> },
    { name: "WebSockets", icon: <line x1="22" y1="2" x2="11" y2="13"></line>, path: <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon> }
  ];

  // Duplicate list to achieve continuous infinite marquee loop
  const marqueeItems: TechItem[] = [...techList, ...techList];

  return (
    <section className="section" id="technologies" style={{ padding: "80px 0" }}>
      <div className="container">
        <div className="section-title-wrap reveal active" style={{ marginBottom: "40px" }}>
          <span className="section-tag">OUR TECH STACK</span>
          <h2 className="section-title" style={{ fontSize: "28px" }}>Engineered With Modern Technologies</h2>
        </div>
        
        <div className="tech-marquee-container reveal active">
          <div className="tech-marquee" id="techMarquee">
            {marqueeItems.map((tech, index) => (
              <div className="tech-item" key={index}>
                <div className="tech-icon" aria-hidden="true">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {tech.icon}
                    {tech.path}
                    {tech.dot && <circle cx="6" cy="6" r="0.5" fill="currentColor"></circle>}
                  </svg>
                </div>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
