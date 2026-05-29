"use client";

import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    // -------------------------------------------------------------
    // 1. Custom Cursor Event Handlers
    // -------------------------------------------------------------
    const cursor = document.querySelector(".custom-cursor") as HTMLElement | null;

    const handleCursorMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    const handleCursorHoverOver = (e: MouseEvent) => {
      if (!cursor) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".filter-btn") ||
        target.closest(".slider-dot") ||
        target.closest(".slider-arrow") ||
        target.closest(".social-icon") ||
        target.classList.contains("btn")
      ) {
        cursor.classList.add("hover");
      }
    };

    const handleCursorHoverOut = (e: MouseEvent) => {
      if (!cursor) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".filter-btn") ||
        target.closest(".slider-dot") ||
        target.closest(".slider-arrow") ||
        target.closest(".social-icon") ||
        target.classList.contains("btn")
      ) {
        cursor.classList.remove("hover");
      }
    };

    window.addEventListener("mousemove", handleCursorMove);
    document.addEventListener("mouseover", handleCursorHoverOver);
    document.addEventListener("mouseout", handleCursorHoverOut);

    // -------------------------------------------------------------
    // 2. High-Performance Card Glow Tracker
    // -------------------------------------------------------------
    const handleCardGlow = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const card = target.closest(".card-glow-track") as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      }
    };

    window.addEventListener("mousemove", handleCardGlow);

    // -------------------------------------------------------------
    // 3. Scroll Reveal intersection Observer
    // -------------------------------------------------------------
    const reveals = document.querySelectorAll(".reveal");
    
    // Remove active class for items not in the hero section to prepare for fade-in transition
    reveals.forEach((el) => {
      if (!el.closest("#hero")) {
        el.classList.remove("active");
      }
    });

    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -60px 0px", // Trigger when the element is 60px above the bottom of the viewport
      threshold: 0.05,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // Trigger once per element
        }
      });
    }, observerOptions);

    reveals.forEach((el) => {
      // Elements inside hero are already visible and active
      if (!el.closest("#hero")) {
        observer.observe(el);
      }
    });

    // Clean up event listeners and observers on unmount
    return () => {
      window.removeEventListener("mousemove", handleCursorMove);
      document.removeEventListener("mouseover", handleCursorHoverOver);
      document.removeEventListener("mouseout", handleCursorHoverOut);
      window.removeEventListener("mousemove", handleCardGlow);
      observer.disconnect();
    };
  }, []);

  return null;
}
