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
  // Saubere URL für die statische Case-Study-Seite (public/referenzprojekt.html)
  async rewrites() {
    return [{ source: '/referenzprojekt', destination: '/referenzprojekt.html' }];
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
