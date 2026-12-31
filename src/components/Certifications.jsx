import React from 'react';
import { motion } from 'framer-motion';

const easeOutExpo = [0.22, 1, 0.36, 1];

const certsList = [
  {
    title: 'Inheritance and Data Structures in Java',
    issuer: 'Univ. of Pennsylvania',
    badge: 'UPenn',
    link: 'https://coursera.org/verify/BRQHLUTFU40M'
  },
  {
    title: 'Introduction to Object-Oriented Programming with Java',
    issuer: 'LearnQuest',
    badge: 'LearnQuest',
    link: 'https://coursera.org/verify/V60SGT3D64PZ'
  },
  {
    title: 'Object-Oriented Hierarchies in Java',
    issuer: 'LearnQuest',
    badge: 'LearnQuest',
    link: 'https://coursera.org/verify/M77MQN3OZSK5'
  },
  {
    title: 'Java Class Library',
    issuer: 'LearnQuest',
    badge: 'LearnQuest',
    link: 'https://coursera.org/verify/YK4QTROI0GQU'
  },
  {
    title: 'Introduction to Java',
    issuer: 'LearnQuest',
    badge: 'LearnQuest',
    link: 'https://www.coursera.org/account/accomplishments/verify/NGFDZ1R6BGGZ'
  },
  {
    title: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'IBM',
    badge: 'IBM',
    link: 'https://www.coursera.org/account/accomplishments/verify/AG8YNWDETY2I'
  },
  {
    title: 'Crash Course on Python',
    issuer: 'Google',
    badge: 'Google',
    link: 'https://www.coursera.org/account/accomplishments/verify/VNRXL0G4GU2L'
  },
  {
    title: 'Introduction to HTML, CSS & JavaScript',
    issuer: 'IBM',
    badge: 'IBM',
    link: 'https://www.coursera.org/account/accomplishments/verify/GZBJRQ3WXN7D'
  },
  {
    title: 'Introduction to AI',
    issuer: 'Google',
    badge: 'Google',
    link: 'https://www.coursera.org/account/accomplishments/verify/6Z0Z35H3EXW9'
  },
  {
    title: 'AI Foundations: How Artificial Intelligence Works',
    issuer: 'IBM',
    badge: 'IBM',
    link: 'https://www.coursera.org/account/accomplishments/verify/QNLLRGGH636N'
  }
];

function CertificateThumb({ badge }) {
  return (
    <div className="cert-thumb" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {badge === 'Google' ? (
          <>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 8v4l3 2" />
          </>
        ) : badge === 'IBM' ? (
          <>
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </>
        ) : badge === 'UPenn' ? (
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        ) : (
          <>
            <rect x="4" y="4" width="16" height="12" rx="2" />
            <path d="M9 19l3-2 3 2v-3H9v3z" />
          </>
        )}
      </svg>
      <span className="cert-thumb-lines" />
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <span className="section-eyebrow">Credentials &amp; Milestones</span>
        <h2 className="section-title">Achievements &amp; Certifications</h2>
        <p className="section-subtitle">
          Academic performance and industry-verified Coursera credentials from Google, IBM, the University of Pennsylvania, and LearnQuest.
        </p>
      </motion.div>

      {/* Achievements Highlight Grid */}
      <div className="achievements-grid">
        <motion.div
          className="about-card achievement-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
        >
          <div className="about-card-icon">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <span className="achievement-kicker">Academic Excellence</span>
          <div className="achievement-stat">8.52 SPI (Sem 4)</div>
          <p className="achievement-desc">
            Strong academic standing in B.E. Computer Engineering at Lok Jagruti Kendra (LJK) University, Ahmedabad.
          </p>
        </motion.div>

        <motion.a
          href="https://github.com/jalp-patel-495"
          target="_blank"
          rel="noopener noreferrer"
          className="about-card achievement-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.08 }}
          whileHover={{ y: -3 }}
        >
          <div className="about-card-icon">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </div>
          <span className="achievement-kicker">GitHub Portfolio</span>
          <div className="achievement-stat">6+ Projects</div>
          <p className="achievement-desc">
            Open-source repositories across Python, FastAPI, Django, React.js, and Java @jalp-patel-495.
          </p>
        </motion.a>

        <motion.div
          className="about-card achievement-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.16 }}
        >
          <div className="about-card-icon">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
          </div>
          <span className="achievement-kicker">Certifications</span>
          <div className="achievement-stat">10 Verified Badges</div>
          <p className="achievement-desc">
            Industry credentials from Google, IBM, UPenn, and LearnQuest with live verification links.
          </p>
        </motion.div>
      </div>

      {/* Professional Certificate Cards */}
      <div className="certs-grid">
        {certsList.map((cert, index) => (
          <motion.a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card"
            title={`Verify Certificate: ${cert.title}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.42, ease: easeOutExpo, delay: (index % 2) * 0.06 }}
          >
            <CertificateThumb badge={cert.badge} />
            <div className="cert-info">
              <div className="cert-issuer-row">
                <span className="cert-badge">{cert.badge}</span>
                <span className="cert-verify-cue">Issued by {cert.issuer}</span>
              </div>
              <h3>{cert.title}</h3>
              <span className="cert-verify-cue">Click to Verify Credential</span>
            </div>
            <div className="cert-icon" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
