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
        delayChildren: introActive ? 0.04 : 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: introActive ? 1 : 0, y: introActive ? 6 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: easeOutExpo }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        {/* Left Column: Software Developer Introduction & CTAs */}
        <motion.div
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate={introActive ? 'hidden' : 'visible'}
        >
          <motion.div className="hero-intro-pill" variants={itemVariants}>
            <span className="hero-status-dot" aria-hidden="true"></span>
            <span>SOFTWARE DEVELOPER • AHMEDABAD, INDIA</span>
          </motion.div>

          <motion.h1 className="hero-main-title" variants={itemVariants}>
            Jalp Patel
            <span className="hero-role-accent">
              Software Developer &amp; Python Intern
            </span>
          </motion.h1>

          <motion.div className="hero-meta-row" variants={itemVariants}>
            <div className="hero-meta-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <span>Python Developer Intern @ Axisray</span>
            </div>
            <div className="hero-meta-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
              </svg>
              <span>B.E. Computer Engineering @ LJ University (SPI: 8.52)</span>
            </div>
          </motion.div>

          <motion.p className="hero-description" variants={itemVariants}>
            Software Developer and Computer Engineering student building scalable full-stack web applications, RESTful APIs, and AI-powered platforms with Python, Django, FastAPI, React.js, Java, and MySQL.
          </motion.p>

          <motion.div className="hero-buttons-row" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="hero-btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View Projects
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </motion.a>

            <motion.a
              href="#contact"
              className="hero-btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Get In Touch
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenResume}
              className="hero-btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Resume
            </motion.button>

            <motion.a
              href="https://github.com/jalp-patel-495"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-social"
              title="GitHub Profile"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              GitHub
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/jalp-patel-8572b8339/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-social"
              title="LinkedIn Profile"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              LinkedIn
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Minimalist Obsidian Developer Specification Card */}
        <motion.div
          className="hero-visual-wrapper"
          initial={{ opacity: introActive ? 1 : 0, y: introActive ? 8 : 24 }}
          animate={introActive ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeOutExpo, delay: introActive ? 0.04 : 0.16 }}
        >
          <motion.div
            className="hero-dev-card"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
          >
            <div className="hero-dev-card-bar">
              <div className="hero-dev-dots" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="hero-dev-filename">developer.profile.ts</span>
            </div>

            <div className="hero-dev-code" aria-label="Developer technical summary">
              <div className="code-line"><span className="code-num">1</span><span><span className="code-kw">const</span> <span className="code-val">developer</span> = {'{'}</span></div>
              <div className="code-line"><span className="code-num">2</span><span>&nbsp;&nbsp;<span className="code-key">name</span>: <span className="code-str">"Jalp Patel"</span>,</span></div>
              <div className="code-line"><span className="code-num">3</span><span>&nbsp;&nbsp;<span className="code-key">role</span>: <span className="code-str">"Software Developer"</span>,</span></div>
              <div className="code-line"><span className="code-num">4</span><span>&nbsp;&nbsp;<span className="code-key">intern</span>: <span className="code-str">"Python Dev @ Axisray"</span>,</span></div>
              <div className="code-line"><span className="code-num">5</span><span>&nbsp;&nbsp;<span className="code-key">degree</span>: <span className="code-str">"B.E. Computer Engg"</span>,</span></div>
              <div className="code-line"><span className="code-num">6</span><span>&nbsp;&nbsp;<span className="code-key">university</span>: <span className="code-str">"LJ University"</span>,</span></div>
              <div className="code-line"><span className="code-num">7</span><span>&nbsp;&nbsp;<span className="code-key">stack</span>: [<span className="code-str">"Python"</span>, <span className="code-str">"React"</span>, <span className="code-str">"Java"</span>],</span></div>
              <div className="code-line"><span className="code-num">8</span><span>&nbsp;&nbsp;<span className="code-key">backend</span>: [<span className="code-str">"Django"</span>, <span className="code-str">"FastAPI"</span>, <span className="code-str">"MySQL"</span>]</span></div>
              <div className="code-line"><span className="code-num">9</span><span>{'}'};</span></div>
            </div>

            <div className="hero-dev-metrics">
              <div className="hero-dev-metric">
                <strong>8.52</strong>
                <span>Sem 4 SPI</span>
              </div>
              <div className="hero-dev-metric">
                <strong>7+</strong>
                <span>Projects Built</span>
              </div>
              <div className="hero-dev-metric">
                <strong>10</strong>
                <span>Verified Certs</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
