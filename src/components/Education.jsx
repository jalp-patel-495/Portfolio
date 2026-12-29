import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const educationMilestones = [
  {
    period: '2024 – 2028 (Expected)',
    badge: 'Sem 4 SPI: 8.52 / 10',
    title: 'B.E. in Computer Engineering',
    institution: 'L.J. Institute of Engineering and Technology (LJ University), Ahmedabad',
    description:
      'Pursuing Bachelor of Engineering in Computer Engineering with a focus on Data Structures, Object-Oriented Programming, Database Management Systems, and Operating Systems.',
    tags: ['Data Structures', 'OOP', 'DBMS', 'Operating Systems']
  },
  {
    period: 'Present',
    badge: 'Active Internship',
    title: 'Python Developer Intern',
    institution: 'Axisray',
    description:
      'Contributing to Python development, backend engineering workflows, REST API architecture, and full-stack web applications using modern frameworks.',
    tags: ['Python', 'Backend Engineering', 'REST APIs', 'Full-Stack']
  }
];

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.education-title', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.education-title',
            start: 'top 86%',
            once: true
          }
        });

        gsap.fromTo(
          '.timeline-line-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-wrapper',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6
            }
          }
        );

        const items = gsap.utils.toArray('.timeline-item');
        items.forEach((item, index) => {
          const dot = item.querySelector('.timeline-dot');
          const card = item.querySelector('.timeline-card');

          if (dot) {
            gsap.from(dot, {
              scale: 0,
              opacity: 0,
              duration: 0.45,
              ease: 'back.out(2)',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 82%',
                once: true
              }
            });
          }

          if (card) {
            gsap.from(card, {
              x: index % 2 === 0 ? -36 : 36,
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 82%',
                once: true
              }
            });
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef}>
      <h2 className="section-title education-title">Education &amp; Journey</h2>

      <div className="timeline-wrapper">
        <div className="timeline-line-track" aria-hidden="true">
          <div className="timeline-line-fill" />
        </div>

        {educationMilestones.map((item, idx) => (
          <div
            key={item.title}
            className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}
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
              <div className="timeline-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
