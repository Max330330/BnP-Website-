'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

// Sanftes, leicht nachlaufendes Scrollen (wie auf der Referenzseite).
// Respektiert "prefers-reduced-motion" und smootht auch In-Page-Anker (#…).
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      // Kürzerer Nachlauf: Lenis scrollt per JS auf dem Main Thread – je länger
      // der Ease-Out-Tail, desto länger können Long Tasks den Scroll einfrieren.
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Anker-Links (#id) sanft anscrollen
    const onClick = (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname) return; // andere Seite
      const target = url.hash && document.querySelector(url.hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
        history.pushState(null, '', url.hash);
      }
    };
    document.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
