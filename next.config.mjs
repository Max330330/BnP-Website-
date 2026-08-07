/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Erlaubte Qualitätsstufen (75 = Standard, 95 = Team-Porträts)
    qualities: [75, 95],
    // Erlaubt das Optimieren unserer eigenen (vertrauenswürdigen) SVG-Platzhalter.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Sprach-Routing OHNE Middleware (Middleware crashte auf Vercels Edge-Runtime):
  // Diese Regeln laufen in der Routing-Schicht des Hosts – nichts, was abstürzen kann.
  // /de-URLs → kanonische URL ohne Präfix (keine doppelten Inhalte)
  async redirects() {
    return [
      { source: '/de', destination: '/', permanent: true },
      { source: '/de/:path*', destination: '/:path*', permanent: true },
    ];
  },
  async rewrites() {
    return {
      // beforeFiles: greift VOR Dateisystem- und dynamischem Routing
      beforeFiles: [
        // Statische Case-Study-Seiten (public/*.html) pro Sprache
        { source: '/referenzprojekt', destination: '/referenzprojekt.html' },
        { source: '/en/referenzprojekt', destination: '/referenzprojekt-en.html' },
        // Deutsch (Standard) lebt ohne Präfix: intern aufs [lang]-Segment mappen
        { source: '/', destination: '/de' },
        {
          source: '/:path((?!en$|en/|de$|de/|api/|_next/|.*\\..*).*)',
          destination: '/de/:path',
        },
      ],
    };
  },
  // Grundlegende Security-Header für alle Seiten
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // MIME-Sniffing unterbinden
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Einbetten in fremde Seiten verhindern (Clickjacking-Schutz)
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Referrer nur als Origin an fremde Seiten weitergeben
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Sensible Browser-APIs, die die Seite nicht nutzt, explizit abschalten
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
