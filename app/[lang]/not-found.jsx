'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    eyebrow: 'Fehler 404',
    title: 'Diese Seite ist nicht auffindbar',
    text: 'Die angeforderte Seite existiert nicht oder wurde verschoben – wie eine Sendung ohne Frachtpapiere. Wir bringen Sie zurück auf Kurs.',
    home: 'Zur Startseite',
    contact: 'Kontakt aufnehmen',
  },
  en: {
    eyebrow: 'Error 404',
    title: 'This page cannot be found',
    text: 'The requested page does not exist or has been moved – like a shipment without freight documents. Let us get you back on course.',
    home: 'Back to homepage',
    contact: 'Contact us',
  },
};

export default function NotFound() {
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
          <Link
            href={prefix || '/'}
            className="rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: GOLD, color: GREEN }}
          >
            {t.home}
          </Link>
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-md border px-6 py-3 font-semibold transition-colors"
            style={{ borderColor: 'var(--heading)', color: 'var(--heading)' }}
          >
            {t.contact}
          </Link>
        </div>
      </div>
    </main>
  );
}
