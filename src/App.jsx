import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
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

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeModalId, setActiveModalId] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme-mode') || 'light');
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  // Sync theme with DOM and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme-mode', theme);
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

  // Always start from top of Home page on refresh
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
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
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
        <Footer onOpenResume={navigateToResume} />
        <BackToTop />
        <ProjectModal
          activeProjectId={activeModalId}
          onClose={() => setActiveModalId(null)}
        />
      </div>
    </MotionConfig>
  );
}
