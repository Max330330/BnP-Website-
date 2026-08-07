'use client';

import { usePathname } from 'next/navigation';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    eyebrow: 'Technischer Fehler',
    title: 'Da ist etwas schiefgelaufen',
    text: 'Beim Laden dieser Seite ist ein unerwarteter Fehler aufgetreten. Bitte laden Sie die Seite neu – oder kontaktieren Sie uns direkt, wir helfen sofort weiter.',
    reload: 'Seite neu laden',
    contact: 'Kontakt aufnehmen',
  },
  en: {
    eyebrow: 'Technical error',
    title: 'Something went wrong',
    text: 'An unexpected error occurred while loading this page. Please reload the page – or contact us directly, we are happy to help.',
    reload: 'Reload page',
    contact: 'Contact us',
  },
};

// Fängt Laufzeitfehler in Seiten/Komponenten ab (z. B. WebGL-Probleme),
// statt den Besucher auf einer weißen Seite stehen zu lassen.
export default function Error({ error, reset }) {
  const pathname = usePathname() || '/';
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';
  const t = T[lang];
  const prefix = lang === 'en' ? '/en' : '';

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
          {t.eyebrow}
        </p>
        <h1 className="mb-4 font-serif text-4xl font-semibold md:text-5xl" style={{ color: 'var(--heading)' }}>
          {t.title}
        </h1>
        <p className="mx-auto mb-8 max-w-md text-[#4b524d]">{t.text}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: GOLD, color: GREEN }}
          >
            {t.reload}
          </button>
          <a
            href={`${prefix}/kontakt`}
            className="rounded-md border px-6 py-3 font-semibold transition-colors"
            style={{ borderColor: 'var(--heading)', color: 'var(--heading)' }}
          >
            {t.contact}
          </a>
        </div>
      </div>
    </main>
  );
}
