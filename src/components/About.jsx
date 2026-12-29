import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-title', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-title',
            start: 'top 86%',
            once: true
          }
        });

        gsap.from('.about-animate-left', {
          x: -36,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-text',
            start: 'top 82%',
            once: true
          }
        });

        gsap.from('.about-showcase-card', {
          x: 32,
          y: 20,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-showcase-wrapper',
            start: 'top 82%',
            once: true
          }
        });

        gsap.from('.about-metric-card', {
          y: 22,
          scale: 0.95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-metrics-grid',
            start: 'top 86%',
            once: true
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <h2 className="section-title about-title">About Me</h2>
      <div className="about-content">
        {/* Left Column: Biography & Background */}
        <div className="about-text">
          <div className="about-intro-badge about-animate-left">
            <span className="about-pulse-dot"></span>
            Python Developer Intern @ Axisray & Student
          </div>
          <p className="about-animate-left">
            I am a passionate <strong>Computer Engineering student</strong> and <strong>Python Developer Intern</strong> at <strong>Axisray</strong>, with hands-on experience in Python backend engineering, full-stack web development, and relational database systems.
          </p>
          <p className="about-animate-left">
            Proficient in <strong>Java, Python, React.js, Django, Flask, and MySQL</strong>, I love building scalable applications, designing RESTful APIs, and implementing clean Object-Oriented software architectures with robust Data Structures.
          </p>
          <p className="about-animate-left">
            Always eager to tackle challenging problems, collaborate on innovative projects, and explore modern machine learning and cloud infrastructures.
          </p>

          <div className="about-quick-info about-animate-left">
            <div className="quick-info-item">
              <span className="quick-info-label">📍 Location:</span>
              <span className="quick-info-val">Ahmedabad, India</span>
            </div>
            <div className="quick-info-item">
              <span className="quick-info-label">💼 Current Role:</span>
              <span className="quick-info-val">Python Developer Intern @ Axisray</span>
            </div>
            <div className="quick-info-item">
              <span className="quick-info-label">🚀 Focus:</span>
              <span className="quick-info-val">Software Developer & Backend Developer</span>
            </div>
          </div>

          <div className="about-actions about-animate-left">
            <a href="#projects" className="btn-primary">
              View Featured Projects
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Column: Showcase Card */}
        <div className="about-showcase-wrapper">
          <div className="about-showcase-card visible">
            {/* Top Graduation Icon */}
            <div className="about-icon-badge">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
              </svg>
            </div>

            {/* Current SPI Pill Badge */}
            <div className="about-spi-pill">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>Sem 4 SPI: 8.52 / 10</span>
            </div>

            {/* University & Degree Heading */}
            <h3 className="about-showcase-title">LJ University, Ahmedabad</h3>
            <div className="about-showcase-subtitle">
              B.E. in Computer Engineering (2024 – 2028)
            </div>

            {/* Description Text */}
            <p className="about-showcase-desc">
              Dedicated Computer Engineering student and Python Developer Intern at Axisray with a passion for Python backend infrastructure, relational databases, and machine learning systems.
            </p>

            {/* 2x2 Highlights Grid */}
            <div className="about-metrics-grid">
              <div className="about-metric-card">
                <div className="about-metric-val">8.52 / 10</div>
                <div className="about-metric-label">Sem 4 SPI</div>
              </div>

              <div className="about-metric-card">
                <div className="about-metric-val">B.E. / B.Tech</div>
                <div className="about-metric-label">Degree Program</div>
              </div>

              <div className="about-metric-card">
                <div className="about-metric-val">7 Full-Stack & AI</div>
                <div className="about-metric-label">Featured Projects</div>
              </div>

              <div className="about-metric-card">
                <div className="about-metric-val">10 Google / IBM / UPenn</div>
                <div className="about-metric-label">Certifications</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
