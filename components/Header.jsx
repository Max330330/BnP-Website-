'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const NAV = {
  de: [
    { label: 'Leistungen', href: '/leistungen' },
    { label: 'Branchen', href: '/branchen' },
    {
      label: 'Unternehmen',
      children: [
        { label: 'Über uns', href: '/ueber-uns' },
        { label: 'Karriere', href: '/karriere' },
        { label: 'Nachhaltigkeit', href: '/nachhaltigkeit' },
      ],
    },
    { label: 'Kontakt', href: '/kontakt' },
  ],
  en: [
    { label: 'Services', href: '/leistungen' },
    { label: 'Industries', href: '/branchen' },
    {
      label: 'Company',
      children: [
        { label: 'About Us', href: '/ueber-uns' },
        { label: 'Careers', href: '/karriere' },
        { label: 'Sustainability', href: '/nachhaltigkeit' },
      ],
    },
    { label: 'Contact', href: '/kontakt' },
  ],
};

const CTA = { de: 'Angebot anfragen', en: 'Request a quote' };
const MENU_LABEL = { de: 'Menü öffnen', en: 'Open menu' };

// Kompakte Flaggen als Inline-SVG (kein zusätzlicher Request, gestochen scharf)
function FlagDE({ className }) {
  return (
    <svg viewBox="0 0 5 3" className={className} aria-hidden="true">
      <rect width="5" height="1" y="0" fill="#000" />
      <rect width="5" height="1" y="1" fill="#D00" />
      <rect width="5" height="1" y="2" fill="#FFCE00" />
    </svg>
  );
}

function FlagEN({ className }) {
  return (
    <svg viewBox="0 0 60 36" className={className} aria-hidden="true">
      <rect width="60" height="36" fill="#012169" />
      <path d="M0,0 60,36 M60,0 0,36" stroke="#fff" strokeWidth="7" />
      <path d="M0,0 60,36 M60,0 0,36" stroke="#C8102E" strokeWidth="3" />
      <path d="M30,0 V36 M0,18 H60" stroke="#fff" strokeWidth="12" />
      <path d="M30,0 V36 M0,18 H60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}

// Sprachumschalter: verlinkt auf dieselbe Seite in der jeweils anderen Sprache.
function LanguageSwitch({ lang }) {
  const pathname = usePathname() || '/';
  // Pfad ohne Sprachpräfix ermitteln. Achtung: Durch das Middleware-Rewrite
  // kann usePathname() auch den internen /de-Pfad liefern – beide abstreifen.
  let basePath = pathname;
  if (basePath === '/en' || basePath === '/de') basePath = '/';
  else if (basePath.startsWith('/en/') || basePath.startsWith('/de/')) basePath = basePath.slice(3);
  const dePath = basePath || '/';
  const enPath = basePath === '/' ? '/en' : `/en${basePath}`;

  const itemClass = (active) =>
    `flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 transition-transform hover:scale-105 ${
      active ? '' : 'opacity-50 hover:opacity-90'
    }`;

  return (
    <div className="flex items-center gap-1.5" aria-label="Sprache / Language">
      <Link
        href={dePath}
        title="Deutsch"
        aria-label="Deutsch"
        aria-current={lang === 'de' ? 'true' : undefined}
        className={itemClass(lang === 'de')}
        style={{ borderColor: lang === 'de' ? GOLD : 'transparent' }}
      >
        <FlagDE className="h-full w-full object-cover" />
      </Link>
      <Link
        href={enPath}
        title="English"
        aria-label="English"
        aria-current={lang === 'en' ? 'true' : undefined}
        className={itemClass(lang === 'en')}
        style={{ borderColor: lang === 'en' ? GOLD : 'transparent' }}
      >
        <FlagEN className="h-full w-full object-cover" />
      </Link>
    </div>
  );
}

// Desktop-Dropdown: öffnet bei Hover und Fokus (Tastatur), schließt verzögert,
// damit der Mauszeiger den Weg ins Menü ohne Flackern schafft.
function DesktopDropdown({ item, prefix }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        onFocus={openNow}
        className="flex items-center gap-1.5 text-sm font-medium text-[#1f2421] transition-colors hover:text-[#113B24]"
      >
        {item.label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 pt-3"
          onMouseEnter={openNow}
          onMouseLeave={closeSoon}
        >
          <div className="overflow-hidden rounded-xl border border-black/5 bg-white py-2 shadow-lg">
            {item.children.map((c) => (
              <Link
                key={c.href}
                href={`${prefix}${c.href}`}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-[#1f2421] transition-colors hover:bg-black/5 hover:text-[#113B24]"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header({ lang = 'de' }) {
  const [open, setOpen] = useState(false);
  const prefix = lang === 'en' ? '/en' : '';
  const nav = NAV[lang] || NAV.de;

  return (
    // Bewusst OHNE backdrop-blur: Der Blur muss sonst bei jedem Scroll-Frame
    // (und über dem Hero-Video in jedem Frame) neu berechnet werden – teuer.
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/95">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 md:px-12">
        <Link href={prefix || '/'} className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {/* Pixelgenaue Logo-Varianten je Bildschirmdichte (Lanczos + Nachschärfung):
              der Browser skaliert nicht mehr selbst → maximale Schärfe, auch bei
              Windows-Displayskalierung 125/150 %. Desktop 64px (lg:h-16),
              Mobil 48px (h-12) – Leistenhöhe unverändert. */}
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet="/logo-h64.png 1x, /logo-h96.png 1.5x, /logo-h128.png 2x, /logo-h192.png 3x"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-h48.png"
              srcSet="/logo-h48.png 1x, /logo-h96.png 2x, /logo-h144.png 3x"
              alt="Bausch & Partners Logistics"
              className="h-12 w-auto lg:h-16"
            />
          </picture>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) =>
            n.children ? (
              <DesktopDropdown key={n.label} item={n} prefix={prefix} />
            ) : (
              <Link
                key={n.href}
                href={`${prefix}${n.href}`}
                className="text-sm font-medium text-[#1f2421] transition-colors hover:text-[#113B24]"
              >
                {n.label}
              </Link>
            )
          )}
          <LanguageSwitch lang={lang} />
          <ThemeToggle />
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-md px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: GOLD, color: GREEN }}
          >
            {CTA[lang]}
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitch lang={lang} />
          <ThemeToggle />
          <button
            type="button"
            aria-label={MENU_LABEL[lang]}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md"
            style={{ color: 'var(--heading)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((n) =>
              n.children ? (
                <div key={n.label}>
                  <div className="px-2 pb-1 pt-2.5 text-xs font-semibold uppercase tracking-wider text-[#6b6f6c]">
                    {n.label}
                  </div>
                  {n.children.map((c) => (
                    <Link
                      key={c.href}
                      href={`${prefix}${c.href}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-4 py-2.5 text-base font-medium text-[#1f2421] hover:bg-black/5"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={n.href}
                  href={`${prefix}${n.href}`}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2.5 text-base font-medium text-[#1f2421] hover:bg-black/5"
                >
                  {n.label}
                </Link>
              )
            )}
            <Link
              href={`${prefix}/kontakt`}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md px-5 py-3 text-center text-base font-semibold"
              style={{ background: GOLD, color: GREEN }}
            >
              {CTA[lang]}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
