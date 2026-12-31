import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const sectionRef = useRef(null);

  const certsList = [
    {
      title: 'Inheritance and Data Structures in Java',
      issuer: 'Univ. of Pennsylvania',
      badge: 'UPenn',
      link: 'https://coursera.org/verify/BRQHLUTFU40M',
      isVerified: true
    },
    {
      title: 'Introduction to Object-Oriented Programming with Java',
      issuer: 'LearnQuest',
      badge: 'LearnQuest',
      link: 'https://coursera.org/verify/V60SGT3D64PZ',
      isVerified: true
    },
    {
      title: 'Object-Oriented Hierarchies in Java',
      issuer: 'LearnQuest',
      badge: 'LearnQuest',
      link: 'https://coursera.org/verify/M77MQN3OZSK5',
      isVerified: true
    },
    {
      title: 'Java Class Library',
      issuer: 'LearnQuest',
      badge: 'LearnQuest',
      link: 'https://coursera.org/verify/YK4QTROI0GQU',
      isVerified: true
    },
    {
      title: 'Introduction to Java',
      issuer: 'LearnQuest',
      badge: 'LearnQuest',
      link: 'https://www.coursera.org/account/accomplishments/verify/NGFDZ1R6BGGZ',
      isVerified: true
    },
    {
      title: 'Exploratory Data Analysis for Machine Learning',
      issuer: 'IBM',
      badge: 'IBM',
      link: 'https://www.coursera.org/account/accomplishments/verify/AG8YNWDETY2I',
      isVerified: true
    },
    {
      title: 'Crash Course on Python',
      issuer: 'Google',
      badge: 'Google',
      link: 'https://www.coursera.org/account/accomplishments/verify/VNRXL0G4GU2L',
      isVerified: true
    },
    {
      title: 'Introduction to HTML, CSS & JavaScript',
      issuer: 'IBM',
      badge: 'IBM',
      link: 'https://www.coursera.org/account/accomplishments/verify/GZBJRQ3WXN7D',
      isVerified: true
    },
    {
      title: 'Introduction to AI',
      issuer: 'Google',
      badge: 'Google',
      link: 'https://www.coursera.org/account/accomplishments/verify/6Z0Z35H3EXW9',
      isVerified: true
    },
    {
      title: 'AI Foundations: How Artificial Intelligence Works',
      issuer: 'IBM',
      badge: 'IBM',
      link: 'https://www.coursera.org/account/accomplishments/verify/QNLLRGGH636N',
      isVerified: true
    }
  ];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.certs-title', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.certs-title',
            start: 'top 86%',
            once: true
          }
        });

        gsap.from('.achievement-card', {
          y: 30,
          scale: 0.96,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.achievements-grid',
            start: 'top 83%',
            once: true
          }
        });

        gsap.from('.cert-card', {
          y: 24,
          scale: 0.97,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.certs-grid',
            start: 'top 84%',
            once: true
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="certifications" ref={sectionRef}>
      <h2 className="section-title certs-title">Achievements &amp; Certifications</h2>

      {/* Achievements Highlight Grid */}
      <div className="achievements-grid">
        <div className="about-card achievement-card visible">
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <h3 className="achievement-kicker">Academic Excellence</h3>
          <p className="achievement-stat">8.52 SPI (Sem 4)</p>
          <p className="achievement-desc">
            Top Academic Performer in Semester 4 of B.E. Computer Engineering at Lok Jagruti Kendra (LJK) University.
          </p>
        </div>

        <a href="https://github.com/jalp-patel-495" target="_blank" rel="noopener noreferrer" className="about-card achievement-card visible" style={{ textDecoration: 'none' }}>
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </div>
          <h3 className="achievement-kicker">GitHub Portfolio</h3>
          <p className="achievement-stat">7+ Projects</p>
          <p className="achievement-desc">
            Open-source repositories in React.js, Django, Java, and Python @jalp-patel-495
          </p>
        </a>

        <div className="about-card achievement-card visible">
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
          </div>
          <h3 className="achievement-kicker">Certifications</h3>
          <p className="achievement-stat">10 Verified Badges</p>
          <p className="achievement-desc">
            Industry credentials from Google, IBM, UPenn, and LearnQuest.
          </p>
        </div>
      </div>

      <div className="certs-grid">
        {certsList.map((cert, index) => (
          <a
            key={index}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card"
            title={`Open Verified Certificate: ${cert.title}`}
          >
            <div className="cert-badge">{cert.badge}</div>
            <div className="cert-info">
              <h3>{cert.title}</h3>
              <p>Issued by {cert.issuer} • Click to Verify</p>
            </div>
            <div className="cert-icon">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
