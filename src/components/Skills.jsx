import React from 'react';
import { motion } from 'framer-motion';

const easeOutExpo = [0.22, 1, 0.36, 1];

function TechIcon({ type }) {
  switch (type) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c-3 0-4 1.2-4 3v2h4v1H6c-2 0-3 1.3-3 4s1 4 3 4h2v-2.5c0-1.5 1-2.5 2.5-2.5h5c1.2 0 2.5-.8 2.5-2.5V5c0-1.8-1.5-3-4-3h-2z" />
          <path d="M12 22c3 0 4-1.2 4-3v-2h-4v-1h6c2 0 3-1.3 3-4s-1-4-3-4h-2v2.5c0 1.5-1 2.5-2.5 2.5h-5C7.3 13 6 13.8 6 15.5V19c0 1.8 1.5 3 4 3h2z" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 15v-4" />
          <path d="M14 15c0 1 .8 1.5 1.8 1.5s1.7-.5 1.7-1.4c0-.9-.7-1.2-1.7-1.5-1-.3-1.7-.6-1.7-1.5 0-.8.7-1.3 1.6-1.3.9 0 1.6.4 1.7 1.2" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'db':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M6 21V9a9 9 0 0 0 9 9" />
        </svg>
      );
    case 'lock':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case 'layout':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

const skillCategories = [
  {
    title: 'Programming Languages',
    subtitle: 'Core Syntax & Logic',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript (ES6+)', icon: 'js' },
      { name: 'HTML5', icon: 'code' },
      { name: 'CSS3', icon: 'layout' }
    ]
  },
  {
    title: 'Frontend Development',
    subtitle: 'UI & Component Architecture',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    skills: [
      { name: 'React.js', icon: 'react' },
      { name: 'Node.js', icon: 'js' },
      { name: 'Express.js', icon: 'api' },
      { name: 'Tailwind CSS', icon: 'layout' },
      { name: 'Bootstrap', icon: 'layout' },
      { name: 'Responsive Design', icon: 'layout' }
    ]
  },
  {
    title: 'Backend Development',
    subtitle: 'APIs, Auth & Server Logic',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
      </svg>
    ),
    skills: [
      { name: 'FastAPI', icon: 'api' },
      { name: 'Django', icon: 'python' },
      { name: 'Django REST Framework', icon: 'api' },
      { name: 'Flask', icon: 'python' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'JWT Auth', icon: 'lock' }
    ]
  },
  {
    title: 'Database',
    subtitle: 'Relational & Document Storage',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M21 19c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      </svg>
    ),
    skills: [
      { name: 'MySQL', icon: 'db' },
      { name: 'PostgreSQL', icon: 'db' },
      { name: 'MongoDB', icon: 'db' },
      { name: 'SQLite', icon: 'db' }
    ]
  },
  {
    title: 'AI & Machine Learning',
    subtitle: 'Deep Learning & Data Analytics',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    ),
    skills: [
      { name: 'PyTorch', icon: 'ai' },
      { name: 'OpenCV', icon: 'ai' },
      { name: 'Scikit-Learn', icon: 'ai' },
      { name: 'Pandas', icon: 'ai' },
      { name: 'NumPy', icon: 'ai' },
      { name: 'Plotly', icon: 'ai' },
      { name: 'Seaborn', icon: 'ai' },
      { name: 'Streamlit', icon: 'python' }
    ]
  },
  {
    title: 'Development Tools',
    subtitle: 'Workflow, Testing & Deployment',
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    ),
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'git' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Postman', icon: 'api' },
      { name: 'Vercel', icon: 'layout' }
    ]
  }
];

const coreFoundations = [
  'Data Structures (DS)',
  'Object-Oriented Programming (OOP)',
  'DBMS',
  'Operating Systems',
  'MVC Architecture',
  'CRUD Systems'
];

export default function Skills() {
  return (
    <section id="skills">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        <span className="section-eyebrow">Technical Stack</span>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <p className="section-subtitle">
          A structured overview of the languages, frameworks, databases, and AI tools I use to build production-ready software.
        </p>
      </motion.div>

      <div className="skills-grid-pills">
        {skillCategories.map((cat, index) => (
          <motion.div
            key={cat.title}
            className="skill-category-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -3 }}
          >
            <div className="skill-card-header">
              <div className="skill-card-icon">{cat.icon}</div>
              <div className="skill-card-title">
                <h3>{cat.title}</h3>
                <span>{cat.subtitle}</span>
              </div>
              <span className="skill-count-pill">{cat.skills.length}</span>
            </div>

            <div className="skill-pills-wrapper">
              {cat.skills.map((skill) => (
                <div key={skill.name} className="skill-pill-tag">
                  <span className="skill-tech-icon" aria-hidden="true">
                    <TechIcon type={skill.icon} />
                  </span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="cs-foundations-bar"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: easeOutExpo }}
      >
        <span className="cs-foundations-label">Core Computer Science Foundations:</span>
        <div className="cs-foundations-tags">
          {coreFoundations.map((topic) => (
            <span key={topic} className="tech-tag">
              {topic}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
