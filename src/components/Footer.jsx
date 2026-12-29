import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from(footerRef.current, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            once: true
          }
        });
      }, footerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-logo">Jalp Patel</div>
      <p>&copy; Jalp Patel. Built with React & Vite.</p>
    </footer>
  );
}
