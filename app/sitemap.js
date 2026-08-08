import { SERVICES } from '@/lib/services';

const BASE = 'https://www.bnp-logistics.com';

export default function sitemap() {
  const paths = [
    { path: '/', priority: 1.0 },
    { path: '/leistungen', priority: 0.9 },
    { path: '/branchen', priority: 0.8 },
    { path: '/ueber-uns', priority: 0.8 },
    { path: '/karriere', priority: 0.5 },
    { path: '/nachhaltigkeit', priority: 0.5 },
    { path: '/referenzprojekt', priority: 0.7 },
    { path: '/kontakt', priority: 0.9 },
    { path: '/impressum', priority: 0.3 },
    { path: '/datenschutz', priority: 0.3 },
    ...SERVICES.map((s) => ({ path: `/leistungen/${s.slug}`, priority: 0.8 })),
  ];

  // Deutsch ohne Präfix, Englisch unter /en/… (englische Seiten leicht niedriger priorisiert)
  return paths.flatMap((p) => [
    {
      url: `${BASE}${p.path === '/' ? '' : p.path}` || BASE,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: p.priority,
    },
    {
      url: `${BASE}/en${p.path === '/' ? '' : p.path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: Math.max(0.1, p.priority - 0.1),
    },
  ]);
}
