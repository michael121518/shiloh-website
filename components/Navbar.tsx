"use client";

import React, { useState, useEffect } from "react";

interface NavItem {
  label: string;
  id: string;
}

export default function Navbar() {
  const [isSticky, setIsSticky] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    // Scroll listener for sticky header
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // IntersectionObserver for tracking active sections
    const sections = document.querySelectorAll("section");
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems: NavItem[] = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Why Us", id: "why-choose" },
    { label: "Projects", id: "portfolio" },
    { label: "Process", id: "process" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className={`header ${isSticky ? "sticky" : ""}`} id="header">
      <div className="nav-container" style={{ width: "100%" }}>
        <a href="#hero" className="logo" onClick={(e) => handleLinkClick(e, "hero")}>
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="6" y1="3" x2="6" y2="15"></line>
              <circle cx="18" cy="6" r="3" fill="currentColor"></circle>
              <circle cx="6" cy="18" r="3" fill="currentColor"></circle>
              <path d="M18 9a9 9 0 0 1-9 9"></path>
            </svg>
          </div>
          <div className="logo-text">Shiloh<span>Digital</span></div>
        </a>
        
        <nav aria-label="Main Navigation">
          <ul className={`nav-menu ${isMenuOpen ? "open" : ""}`} id="navMenu">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-actions-mobile" style={{ display: isMenuOpen ? "flex" : "none" }}>
              <a href="#contact" className="btn btn-primary" onClick={(e) => handleLinkClick(e, "contact")}>
                Get Started
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="nav-actions">
          <a href="#contact" className="btn btn-secondary" onClick={(e) => handleLinkClick(e, "contact")}>
            Talk to Expert
          </a>
          <a href="#contact" className="btn btn-primary" onClick={(e) => handleLinkClick(e, "contact")}>
            Get Started
          </a>
        </div>
        
        <button
          className={`mobile-toggle ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          aria-expanded={isMenuOpen}
          aria-controls="navMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
