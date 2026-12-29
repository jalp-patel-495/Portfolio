import React, { useEffect, useCallback, useRef } from 'react';

const INTRO_STORAGE_KEY = 'portfolio-intro-seen';
const INTRO_DURATION_MS = 3850;

export default function LaptopIntro({ onFinish }) {
  const finishedRef = useRef(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    if (onFinish) onFinish();
  }, [onFinish]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Mark session seen once mounted (delayed slightly to avoid React StrictMode double-mount false-skip)
    const seenTimer = setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    }, 100);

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
      clearTimeout(seenTimer);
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
