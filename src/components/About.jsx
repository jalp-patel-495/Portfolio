import React from 'react';
import { motion } from 'framer-motion';

const easeOutExpo = [0.22, 1, 0.36, 1];

export default function About() {
  return (
    <section id="about">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <span className="section-eyebrow">Profile &amp; Background</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Engineering clean backend systems, intuitive web interfaces, and applied machine learning solutions.
        </p>
      </motion.div>

      <div className="about-content">
        {/* Left Column: Attractive Profile Image Presentation */}
        <motion.div
          className="about-profile-wrapper"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <div className="about-profile-card">
            <img
              src="/profile.jpg"
              alt="Jalp Patel — Computer Engineering Student at LJ University, Ahmedabad"
              className="about-profile-img"
              loading="lazy"
              decoding="async"
            />
            <div className="about-profile-overlay">
              <div className="profile-status-line">
                <span className="profile-status-dot" aria-hidden="true"></span>
                <span>Python Developer Intern @ Axisray</span>
              </div>
              <div className="profile-name">Jalp Patel</div>
              <div className="profile-sub">Computer Engineering • Ahmedabad, India</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Developer Introduction & Education Details */}
        <motion.div
          className="about-details-col"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.08 }}
        >
          <div className="about-intro-badge">
            <span className="about-pulse-dot" aria-hidden="true"></span>
            Software Developer &amp; Computer Engineering Student
          </div>

          <div className="about-text">
            <p>
              I am a <strong>Computer Engineering student</strong> and <strong>Python Developer Intern at Axisray</strong> with hands-on experience in backend architecture, REST API development, and full-stack web engineering.
            </p>
            <p>
              Working across <strong>Python, Java, React.js, Django, FastAPI, Flask, and MySQL</strong>, I focus on writing clean, modular code grounded in Object-Oriented Programming, relational database design, and Data Structures.
            </p>
          </div>

          <div className="about-education-card">
            <div className="about-edu-top">
              <div className="about-edu-heading">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
                </svg>
                <span>LJ University, Ahmedabad</span>
              </div>
              <span className="about-spi-pill">Sem 4 SPI: 8.52 / 10</span>
            </div>
            <div className="about-edu-degree">
              B.E. in Computer Engineering • L.J. Institute of Engineering and Technology (2024 – 2028)
            </div>

            <div className="about-metrics-grid">
              <div className="about-metric-card">
                <div className="about-metric-val">8.52 / 10</div>
                <div className="about-metric-label">Sem 4 SPI</div>
              </div>
              <div className="about-metric-card">
                <div className="about-metric-val">Axisray</div>
                <div className="about-metric-label">Python Intern</div>
              </div>
              <div className="about-metric-card">
                <div className="about-metric-val">7 Projects</div>
                <div className="about-metric-label">Full-Stack &amp; AI</div>
              </div>
              <div className="about-metric-card">
                <div className="about-metric-val">10 Certs</div>
                <div className="about-metric-label">Google, IBM, UPenn</div>
              </div>
            </div>
          </div>

          <div className="about-actions">
            <a href="#projects" className="btn-primary">
              Explore Projects
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
