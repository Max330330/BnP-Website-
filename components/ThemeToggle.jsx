'use client';

import { useEffect, useState } from 'react';

// Umschalter Hell/Dunkel. Schreibt die Wahl nach localStorage und setzt die
// .dark-Klasse auf <html>. Das No-Flash-Skript in layout.jsx setzt die Klasse
// bereits vor dem ersten Rendern (kein Aufblitzen beim Laden).
export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const el = document.documentElement;
    const next = !el.classList.contains('dark');
    el.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln'}
      title={dark ? 'Helles Design' : 'Dunkles Design'}
      className={`flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-[#113B24] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10 ${className}`}
    >
      {/* vor dem Mount neutral, um Hydration-Mismatch zu vermeiden */}
      {mounted && dark ? (
        // Sonne (zu hell wechseln)
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        // Mond (zu dunkel wechseln)
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
