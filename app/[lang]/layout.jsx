import '../globals.css';
import { Inter, Manrope } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import MotionProvider from '@/components/MotionProvider';
import { LOCALES, isLocale } from '@/lib/i18n';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Überschriften-Schrift: moderne, geometrische Sans im Stil großer Tech-Marken
const heading = Manrope({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['600', '700', '800'],
  display: 'swap',
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const META = {
  de: {
    title: {
      default: 'Bausch & Partners Logistics – Spedition aus Frankfurt, weltweit im Einsatz',
      template: '%s | Bausch & Partners Logistics',
    },
    description:
      'Bausch & Partners Logistics organisiert Ihre Transporte zu Land, zur See und in der Luft – über ein geprüftes internationales Netzwerk, mit persönlicher Betreuung und transparenten Konditionen.',
    keywords: [
      'Spedition Frankfurt',
      'Frachtvermittlung',
      'Luftfracht',
      'Seefracht',
      'Landverkehr',
      'Logistik',
      'On Board Courier',
      'Schwertransport',
    ],
    ogTitle: 'Bausch & Partners Logistics – weltweit zuverlässig organisiert',
    ogDescription:
      'Transporte zu Land, zur See und in der Luft – über ein geprüftes internationales Netzwerk, mit persönlicher Betreuung.',
    locale: 'de_DE',
  },
  en: {
    title: {
      default: 'Bausch & Partners Logistics – Freight Forwarder from Frankfurt, Operating Worldwide',
      template: '%s | Bausch & Partners Logistics',
    },
    description:
      'Bausch & Partners Logistics organises your transports by road, sea and air – through a vetted international network, with personal support and transparent terms.',
    keywords: [
      'freight forwarder Frankfurt',
      'freight brokerage',
      'air freight',
      'sea freight',
      'road transport',
      'logistics',
      'on board courier',
      'express logistics',
    ],
    ogTitle: 'Bausch & Partners Logistics – reliably organised, worldwide',
    ogDescription:
      'Transports by road, sea and air – through a vetted international network, with personal support.',
    locale: 'en_US',
  },
};

export function generateMetadata({ params }) {
  const lang = isLocale(params.lang) ? params.lang : 'de';
  const m = META[lang];
  return {
    metadataBase: new URL('https://www.bnp-logistics.com'),
    title: m.title,
    description: m.description,
    // Canonical-URLs werden pro Seite explizit gesetzt ('./' würde hier den
    // internen /de-Pfad treffen, der nach außen nur als Umleitung existiert)
    keywords: m.keywords,
    openGraph: {
      type: 'website',
      locale: m.locale,
      siteName: 'Bausch & Partners Logistics',
      title: m.ogTitle,
      description: m.ogDescription,
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: 'Bausch & Partners Logistics GmbH',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.ogTitle,
      description: m.ogDescription,
      images: ['/og.png'],
    },
  };
}

// Strukturierte Firmendaten für Google (Rich Results + lokale Suche/Maps).
// LocalBusiness signalisiert Google ein Unternehmen mit physischem Standort –
// das verknüpft die Website mit dem Google-Unternehmensprofil.
const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  name: 'Bausch & Partners Logistics GmbH',
  url: 'https://www.bnp-logistics.com',
  logo: 'https://www.bnp-logistics.com/logo.png',
  image: 'https://www.bnp-logistics.com/og.png',
  description:
    'Internationale Spedition aus Frankfurt: Transporte zu Land, zur See und in der Luft über ein geprüftes internationales Netzwerk.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gutleutstraße 98',
    addressLocality: 'Frankfurt am Main',
    postalCode: '60329',
    addressCountry: 'DE',
  },
  telephone: '+49 69 34878558',
  email: 'team@bnp-logistics.com',
  foundingDate: '2026-01',
  memberOf: [
    { '@type': 'Organization', name: 'DSLV Bundesverband Spedition und Logistik' },
    { '@type': 'Organization', name: 'Speditions- und Logistikverband Hessen/Rheinland-Pfalz (SLV)' },
  ],
};

export default function RootLayout({ children, params }) {
  const lang = isLocale(params.lang) ? params.lang : null;
  if (!lang) notFound();

  return (
    <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${heading.variable}`}>
      <body className="font-sans">
        {/* Standard ist HELL – Dark Mode nur, wenn der Besucher ihn aktiv gewählt hat */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }}
        />
        <SmoothScroll />
        <MotionProvider>
          <Header lang={lang} />
          {children}
          <Footer lang={lang} />
        </MotionProvider>
        {/* Vercel Web Analytics: cookielose Besucherstatistik (kein Banner nötig) */}
        <Analytics />
      </body>
    </html>
  );
}
