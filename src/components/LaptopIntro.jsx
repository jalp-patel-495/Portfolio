import React, { useEffect, useCallback, useRef } from 'react';

const INTRO_DURATION_MS = 3850;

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
      <div className="lap" aria-hidden="true">
        <div className="lid">
          <div className="screen">
            <b>JALP PATEL</b>
            <span className="intro-role">SOFTWARE DEVELOPER</span>
            <div className="intro-loader">
              <span className="intro-loader-bar" />
            </div>
          </div>
        </div>
        <div className="base" />
      </div>
      <button id="skip" type="button" onClick={completeIntro}>
        Skip Intro
      </button>
    </div>
  );
}
