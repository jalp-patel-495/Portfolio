import React from 'react';
import { motion } from 'framer-motion';

const easeOutExpo = [0.22, 1, 0.36, 1];

const educationMilestones = [
  {
    period: '2024 – 2028 (Expected)',
    badge: 'Sem 4 SPI: 8.52 / 10',
    title: 'B.E. in Computer Engineering',
    institution: 'L.J. Institute of Engineering and Technology (LJ University), Ahmedabad',
    description:
      'Currently pursuing a Bachelor of Engineering in Computer Engineering, gaining knowledge and practical experience in Java, Python, Data Structures, Object-Oriented Programming, Database Management Systems, Full Stack Web Development, Operating Systems, and Python Developer Engineering.',
    tags: ['Java', 'Python', 'Data Structures', 'OOP', 'DBMS', 'Full Stack Web', 'Operating Systems']
  },
  {
    period: 'Present',
    badge: 'Active Internship',
    title: 'Python Developer Intern',
    institution: 'Axisray',
    description:
      'Working as a Python Developer Intern, focusing on Python programming, backend development, database management, application logic, and writing clean, efficient, and maintainable Python code.',
    tags: []
  }
];

export default function Education() {
  return (
    <section id="education">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <span className="section-eyebrow">Academic &amp; Experience</span>
        <h2 className="section-title">Education &amp; Journey</h2>
        <p className="section-subtitle">
          Formal engineering foundations combined with real-world Python backend industry experience.
        </p>
      </motion.div>

      <div className="timeline-wrapper">
        <div className="timeline-line-track" aria-hidden="true">
          <motion.div
            className="timeline-line-fill"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          />
        </div>

        {educationMilestones.map((item, idx) => (
          <motion.div
            key={item.title}
            className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: easeOutExpo, delay: idx * 0.12 }}
          >
            <div className="timeline-dot" aria-hidden="true">
              <span className="timeline-dot-inner" />
            </div>

            <div className="timeline-card">
              <div className="timeline-card-top">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-badge">{item.badge}</span>
              </div>
              <h3 className="timeline-title">{item.title}</h3>
              <div className="timeline-institution">{item.institution}</div>
              <p className="timeline-desc">{item.description}</p>
              {item.tags && item.tags.length > 0 && (
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
