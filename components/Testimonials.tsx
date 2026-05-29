"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

interface ReviewItem {
  avatar: string;
  name: string;
  role: string;
  quote: string;
}

const reviews: ReviewItem[] = [
  {
    avatar: "AM",
    name: "Arvind Mehta",
    role: "CTO, Finova Technologies Ltd",
    quote: "Shiloh Digital completely redesigned our data pipeline architecture. Their API integration engine now runs 850k daily syncing jobs without a single drop. Their commitment to secure coding and structured logic was evident from day one."
  },
  {
    avatar: "SC",
    name: "Sarah Connor",
    role: "Operations Director, Aegis Logistics",
    quote: "We were looking for an enterprise-level custom dashboard with strict permission levels. The software Shiloh Digital built has streamlined our internal workflows and automated manual reports, saving us hundreds of engineering hours."
  },
  {
    avatar: "RK",
    name: "Ramesh Kumar",
    role: "Founder, AgriConnect India",
    quote: "Their execution is top-notch. Our migration to a dockerized AWS cloud environment was completed without service disruptions. Our systems load 40% faster and scale dynamically under traffic surges."
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    autoplayTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000); // 6 seconds
  }, [stopAutoplay]);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  const handleDotClick = (idx: number) => {
    setCurrentIndex(idx);
    startAutoplay();
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    startAutoplay();
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    startAutoplay();
  };

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-title-wrap reveal active">
          <span className="section-tag">TESTIMONIALS</span>
          <h2 className="section-title">What Our Corporate Partners Say</h2>
          <p className="section-desc">Discover the experiences of enterprise leaders who integrated our engineering systems.</p>
        </div>
        
        <div className="testimonials-slider-container glass-panel reveal active" id="testimonialsSlider">
          <div 
            className="testimonials-track" 
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {reviews.map((rev, idx) => (
              <div className="testimonial-slide" key={idx}>
                <div className="testimonial-rating" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" key={sIdx}>
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  ))}
                </div>
                <blockquote className="testimonial-quote">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
                <div className="testimonial-author">
                  <div className="author-avatar">{rev.avatar}</div>
                  <div className="author-info">
                    <h4>{rev.name}</h4>
                    <p>{rev.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="slider-footer">
            <div className="slider-dots" id="sliderDots">
              {reviews.map((_, idx) => (
                <span
                  key={idx}
                  className={`slider-dot ${currentIndex === idx ? "active" : ""}`}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                ></span>
              ))}
            </div>
            
            <div className="slider-arrows">
              <button 
                className="slider-arrow" 
                onClick={handlePrev}
                aria-label="Previous Testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
              </button>
              <button 
                className="slider-arrow" 
                onClick={handleNext}
                aria-label="Next Testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
