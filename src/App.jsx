import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LaptopIntro from './components/LaptopIntro';
import PlexusBackground from './components/PlexusBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import ResumePage from './components/ResumePage';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeModalId, setActiveModalId] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [currentPath, setCurrentPath] = useState(
    window.location.pathname === '/resume' || window.location.hash === '#/resume'
      ? 'resume'
      : 'home'
  );
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isResumeRoute =
      window.location.pathname === '/resume' || window.location.hash === '#/resume';
    if (isResumeRoute) return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  // Sync theme with DOM and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Sync URL Path changes (popstate)
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/resume' || window.location.hash === '#/resume') {
        setCurrentPath('resume');
      } else {
        setCurrentPath('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Always start from top of Home page on refresh (ignore browser scroll restoration & section hashes)
  useEffect(() => {
    if (currentPath !== 'home') return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash && window.location.hash !== '#/resume') {
      window.history.replaceState(null, '', window.location.pathname || '/');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setActiveSection('home');
  }, []);

  const navigateToResume = () => {
    window.history.pushState({}, '', '/resume');
    setCurrentPath('resume');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('home');
    window.scrollTo(0, 0);
  };

  // ScrollSpy for Active Navbar Section
  useEffect(() => {
    if (currentPath === 'resume') return;

    const sections = document.querySelectorAll('section');
    const handleScroll = () => {
      let current = 'home';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 160) {
          current = section.getAttribute('id') || current;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  // Global Scroll Progress & Parallax Background Effects
  useEffect(() => {
    if (currentPath === 'resume') return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.scroll-progress-bar',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2
            }
          }
        );

        gsap.to('.bg-glow-1', {
          yPercent: 25,
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
          }
        });

        gsap.to('.bg-glow-2', {
          yPercent: -25,
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
          }
        });
      });

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [currentPath]);

  // Interactive 3D Card Tilt Effect (desktop hover devices only, respecting reduced motion)
  useEffect(() => {
    if (currentPath === 'resume') return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover =
      window.matchMedia && window.matchMedia('(hover: hover)').matches;

    if (prefersReduced || !canHover) return;

    const tiltElements = document.querySelectorAll(
      '.project-card, .skill-category-card, .about-card, .about-showcase-card, .cert-card, .hero-profile-card'
    );

    const handleMouseMove = (e, elem) => {
      const rect = elem.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;

      elem.style.setProperty('--mouse-x', `${x}px`);
      elem.style.setProperty('--mouse-y', `${y}px`);

      elem.style.transition =
        'transform 0.12s ease, border-color 0.3s ease, box-shadow 0.3s ease';
      elem.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    };

    const handleMouseLeave = (elem) => {
      elem.style.transition =
        'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease, box-shadow 0.3s ease';
      elem.style.transform = '';
    };

    const listeners = [];

    tiltElements.forEach((elem) => {
      const onMove = (e) => handleMouseMove(e, elem);
      const onLeave = () => handleMouseLeave(elem);

      elem.addEventListener('mousemove', onMove);
      elem.addEventListener('mouseleave', onLeave);

      listeners.push({ elem, onMove, onLeave });
    });

    return () => {
      listeners.forEach(({ elem, onMove, onLeave }) => {
        elem.removeEventListener('mousemove', onMove);
        elem.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [currentPath]);

  if (currentPath === 'resume') {
    return (
      <MotionConfig reducedMotion="user">
        <ResumePage onBack={navigateToHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container">
        {showIntro && (
          <LaptopIntro
            onFinish={() => {
              window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
              setActiveSection('home');
              setShowIntro(false);
            }}
          />
        )}
        <div className="scroll-progress-bar" aria-hidden="true" />
        <PlexusBackground />
        <Navbar
          activeSection={activeSection}
          onOpenResume={navigateToResume}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main>
          <Hero onOpenResume={navigateToResume} introActive={showIntro} />
          <About />
          <Education />
          <Projects onOpenModal={(id) => setActiveModalId(id)} />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <ProjectModal
          activeProjectId={activeModalId}
          onClose={() => setActiveModalId(null)}
        />
      </div>
    </MotionConfig>
  );
}
