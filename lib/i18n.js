// Zentrale i18n-Helfer.
// Deutsch ist die Standardsprache und lebt OHNE Präfix unter den bestehenden
// URLs (/leistungen, /kontakt, …) – wichtig für SEO und bestehende Links.
// Englisch liegt unter /en/… – die Middleware schreibt beides intern auf das
// [lang]-Segment um.
export const LOCALES = ['de', 'en'];
export const DEFAULT_LOCALE = 'de';

export function isLocale(value) {
  return LOCALES.includes(value);
}

// Baut aus Sprache + Pfad die öffentliche URL: localePath('en', '/kontakt') → '/en/kontakt'
export function localePath(lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return p === '/' ? '/en' : `/en${p}`;
  return p;
}
