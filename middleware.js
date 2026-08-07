import { NextResponse } from 'next/server';

// Sprach-Routing:
// - Deutsch (Standard) lebt ohne Präfix: /leistungen → intern /de/leistungen
// - Englisch lebt unter /en/…: /en/leistungen → intern /en/leistungen
// - /de/… wird auf die präfixfreie URL umgeleitet (keine doppelten Inhalte)
// - Die statische Case-Study wird hier direkt auf die passende HTML-Datei gemappt.
export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Statische Case-Study (public/*.html) – pro Sprache eine Datei
  if (pathname === '/referenzprojekt') {
    const url = request.nextUrl.clone();
    url.pathname = '/referenzprojekt.html';
    return NextResponse.rewrite(url);
  }
  if (pathname === '/en/referenzprojekt') {
    const url = request.nextUrl.clone();
    url.pathname = '/referenzprojekt-en.html';
    return NextResponse.rewrite(url);
  }

  // Englisch: unverändert durchreichen (matcht das [lang]-Segment direkt)
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return NextResponse.next();
  }

  // /de/… → kanonische URL ohne Präfix
  if (pathname === '/de' || pathname.startsWith('/de/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/de/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  // Deutsch (Standard): intern auf das [lang]-Segment umschreiben
  const url = request.nextUrl.clone();
  url.pathname = `/de${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Alles außer Next-Interna, API-Routen und Dateien mit Endung (Bilder, Fonts, …)
  matcher: ['/((?!_next|api|.*\\..*).*)'],
  // Node.js- statt Edge-Laufzeit (stabil seit Next 15.5): Vercels Edge-Bundling
  // injizierte eine __dirname-Referenz, die es im Edge-Runtime nicht gibt →
  // MIDDLEWARE_INVOCATION_FAILED. Unter Node existiert __dirname immer.
  runtime: 'nodejs',
};
