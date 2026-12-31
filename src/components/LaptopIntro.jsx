import React, { useEffect, useCallback, useRef } from 'react';

const INTRO_DURATION_MS = 3850;

const AMBIENT_PARTICLES = [
  { left: '16%', top: '24%', size: 4, delay: '0s', duration: '4.2s' },
  { left: '24%', top: '68%', size: 5, delay: '0.4s', duration: '4.8s' },
  { left: '34%', top: '18%', size: 3, delay: '0.8s', duration: '4.0s' },
  { left: '66%', top: '20%', size: 4, delay: '0.2s', duration: '4.5s' },
  { left: '78%', top: '34%', size: 5, delay: '0.6s', duration: '4.6s' },
  { left: '82%', top: '70%', size: 3, delay: '0.3s', duration: '4.1s' },
  { left: '20%', top: '46%', size: 3, delay: '1.0s', duration: '4.4s' },
  { left: '73%', top: '58%', size: 4, delay: '0.7s', duration: '4.3s' }
];

export default function LaptopIntro({ onFinish }) {
  const finishedRef = useRef(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (onFinish) onFinish();
  }, [onFinish]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Fallback timer guarantees intro always transitions even if animation events are skipped
    const finishTimer = setTimeout(completeIntro, INTRO_DURATION_MS);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        completeIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(finishTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [completeIntro]);

  const handleAnimationEnd = (e) => {
    if (e.target.id === 'intro' && e.animationName === 'introOut') {
      completeIntro();
    }
  };

  return (
    <div
      id="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio intro animation"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="intro-ambient-light" aria-hidden="true" />
      <div className="intro-particles" aria-hidden="true">
        {AMBIENT_PARTICLES.map((p, i) => (
          <span
            key={i}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>

      <div className="lap" aria-hidden="true">
        <div className="lid">
          <span className="lid-cam" />
          <div className="screen">
            <div className="screen-glow" />
            <div className="screen-content">
              <b>JALP PATEL</b>
              <span className="intro-role">Software Developer</span>
              <div className="intro-loader">
                <span className="intro-loader-bar" />
              </div>
            </div>
          </div>
        </div>
        <div className="base" />
        <div className="lap-shadow" />
      </div>

      <button id="skip" type="button" onClick={completeIntro}>
        Skip Intro
      </button>
    </div>
  );
}
