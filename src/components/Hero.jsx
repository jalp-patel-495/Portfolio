import React from 'react';
import { motion } from 'framer-motion';

const easeOutExpo = [0.22, 1, 0.36, 1];

export default function Hero({ onOpenResume, introActive = false }) {
  const containerVariants = {
    hidden: { opacity: introActive ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: introActive ? 0.05 : 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: introActive ? 1 : 0, y: introActive ? 8 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: easeOutExpo }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        {/* Left Side: Headlines, Meta Badges & Actions */}
        <motion.div
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate={introActive ? 'hidden' : 'visible'}
        >
          {/* Top Intro Pill */}
          <motion.div className="hero-intro-pill" variants={itemVariants}>
            <span className="hero-sparkle-icon">✨</span>
            <span>HEY, I'M JALP PATEL</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 className="hero-main-title" variants={itemVariants}>
            Jalp Patel — Computer Engineering Student & <span className="hero-gradient-text">Python Developer Intern</span>
          </motion.h1>

          {/* Location, University / SPI & Role Meta Tags */}
          <motion.div className="hero-meta-row" variants={itemVariants}>
            <div className="hero-meta-pill">
              <span className="hero-meta-icon">💼</span>
              <span>Python Developer Intern @ Axisray</span>
            </div>
            <div className="hero-meta-pill">
              <span className="hero-meta-icon">📍</span>
              <span>Ahmedabad, India</span>
            </div>
            <div className="hero-meta-pill">
              <span className="hero-meta-icon">🎓</span>
              <span>LJ University (Sem 4 SPI: 8.52 / 10)</span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p className="hero-description" variants={itemVariants}>
            Computer Engineering student and Python Developer Intern at Axisray with hands-on experience building backend and full-stack web applications using Python, Django, Flask, React.js, Java, and MySQL. Skilled in database design, REST API development, JWT authentication, and applying data structures to real-world scalable systems.
          </motion.p>

          {/* Buttons Row */}
          <motion.div className="hero-buttons-row" variants={itemVariants}>
            <motion.a
              href="#contact"
              className="hero-btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </motion.a>
            <motion.a
              href="#projects"
              className="hero-btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View Projects
            </motion.a>
            <motion.button
              type="button"
              onClick={onOpenResume}
              className="hero-btn-glass"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
              Resume
            </motion.button>
            <motion.a
              href="https://github.com/jalp-patel-495"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-social"
              title="GitHub Profile"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              GitHub
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/jalp-patel-8572b8339/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-social linkedin"
              title="LinkedIn Profile"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side: Profile Card with Overlays & Badges */}
        <motion.div
          className="hero-profile-wrapper"
          initial={{ opacity: introActive ? 1 : 0, x: introActive ? 12 : 28, scale: introActive ? 0.99 : 0.96 }}
          animate={introActive ? undefined : { opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: easeOutExpo, delay: introActive ? 0.05 : 0.2 }}
        >
          <div className="hero-profile-card">
            {/* Profile Image */}
            <img
              src="/profile.jpg"
              alt="Jalp Patel — Computer Engineering Student at LJ University, Ahmedabad"
              className="hero-profile-img"
            />

            {/* Bottom Inner Card Overlay */}
            <div className="hero-profile-overlay">
              <div className="profile-status-line">
                <span className="profile-status-dot"></span>
                <span>Python Developer Intern @ Axisray</span>
              </div>
              <div className="profile-name">Jalp Patel</div>
              <div className="profile-sub">Computer Engineering @ LJ University</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
