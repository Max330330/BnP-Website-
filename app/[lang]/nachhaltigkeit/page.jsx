import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import ParallaxImage from '@/components/ParallaxImage';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { localePath } from '@/lib/i18n';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    metaTitle: 'Nachhaltigkeit',
    metaDescription:
      'Nachhaltigkeit bei Bausch & Partners Logistics: effiziente Disposition ohne Leerkilometer, papierlose Abwicklung und transparente Auskunft zu den Emissionen Ihrer Sendungen.',
    eyebrow: 'Unternehmen',
    title: 'Nachhaltigkeit',
    subtitle: 'Verantwortung entlang der Lieferkette',
    lead:
      'Transporte verursachen Emissionen – daran führt kein Weg vorbei. Entscheidend ist, wie sorgfältig sie geplant werden. Als Spedition liegt unser größter Hebel genau dort: in der Wahl des Verkehrsträgers, in der Auslastung der Fahrzeuge und in der Auswahl von Partnern, die unsere Ansprüche teilen.',
    blocks: [
      {
        title: 'Effizienz statt Leerkilometer',
        intro: 'Jede Sendung, die wir disponieren, wird vor der Buchung geprüft:',
        points: [
          'Kürzeste sinnvolle Route für jede Sendung',
          'Fahrzeuggröße passend zum Volumen – vom Sprinter bis zum Sattelzug, statt Kapazität zu verschenken',
          'Bündelung von Sendungen, wo immer es möglich ist',
          'Gut ausgelastete Fahrzeuge und vermiedene Leerfahrten',
        ],
        outro:
          'Das ist der wirksamste und zugleich wirtschaftlichste Beitrag, den eine Spedition leisten kann – Nachhaltigkeit und Kostenvorteil gehen hier in dieselbe Richtung.',
      },
      {
        title: 'Papierlos abwickeln',
        intro:
          'Ein großer Teil der Belastung im Speditionsalltag entsteht nicht auf der Straße, sondern im Büro: Frachtpapiere, Zollunterlagen und Abrechnungen in mehrfacher Ausfertigung. Wir wickeln diese Dokumente konsequent digital ab:',
        points: [
          'Alle Frachtdokumente, Zollbescheide, Rechnungen und Gutschriften inklusive Versanddetails als PDF, XML oder CSV – zum Herunterladen, Speichern oder, wo es wirklich nötig ist, zum Ausdrucken',
          'Digitales Belegwesen über DATEV Unternehmen online',
          'Durchgängiger Workflow ohne Medienbrüche, einfache und revisionssichere Archivierung',
          'Weniger Papier, weniger Postwege, deutlich kürzere Durchlaufzeiten bei Rückfragen zu Ihren Sendungen',
        ],
        outro: null,
      },
      {
        title: 'Transparenz statt Versprechen',
        intro:
          'Wir sind Anfang 2026 gestartet und bauen unsere Nachhaltigkeitsarbeit Schritt für Schritt auf. Statt Ziele zu verkünden, die wir heute nicht belegen können, halten wir es einfach:',
        points: [
          'Transportdaten werden strukturiert erfasst',
          'Weitgehend papierlose Arbeitsweise',
          'Auskunft zu den Emissionen Ihrer Sendungen auf Anfrage',
        ],
        outro: 'Was wir hier kommunizieren, soll nachvollziehbar bleiben.',
      },
    ],
    imageAlt: 'Nachhaltigkeit bei BNP Logistics – Lkw-Silhouette als See im Wald',
    glanceTitle: 'Auf einen Blick',
    glance: [
      'Passende Fahrzeuggröße statt Leerkapazität',
      'Konsequent papierlose Abwicklung',
      'DATEV Unternehmen online',
      'Emissions-Auskunft auf Anfrage',
    ],
    requestQuote: 'Angebot anfragen',
    allServices: 'Unsere Leistungen',
    ctaTitle: 'Sie haben Anforderungen an die CO₂-Bilanz Ihrer Transporte?',
    ctaText:
      'Sprechen Sie uns an – wir prüfen gemeinsam, welche Optionen für Ihre Lieferkette realistisch sind.',
  },
  en: {
    metaTitle: 'Sustainability',
    metaDescription:
      'Sustainability at Bausch & Partners Logistics: efficient dispatching without empty kilometres, paperless processing and transparent information on the emissions of your shipments.',
    eyebrow: 'Company',
    title: 'Sustainability',
    subtitle: 'Responsibility along the supply chain',
    lead:
      'Transport causes emissions – there is no way around that. What matters is how carefully it is planned. As a freight forwarder, our greatest leverage lies exactly there: in the choice of transport mode, in vehicle utilisation and in selecting partners who share our standards.',
    blocks: [
      {
        title: 'Efficiency instead of empty kilometres',
        intro: 'Every shipment we dispatch is reviewed before booking:',
        points: [
          'The shortest sensible route for every shipment',
          'Vehicle size matched to the volume – from van to full truck, instead of giving away capacity',
          'Consolidation of shipments wherever possible',
          'Well-utilised vehicles and avoided empty runs',
        ],
        outro:
          'This is the most effective and at the same time most economical contribution a freight forwarder can make – sustainability and cost advantage point in the same direction here.',
      },
      {
        title: 'Paperless processing',
        intro:
          'A large part of the footprint in day-to-day forwarding is created not on the road but in the office: freight documents, customs paperwork and invoices in multiple copies. We handle these documents consistently digitally:',
        points: [
          'All freight documents, customs decisions, invoices and credit notes, including shipping details, as PDF, XML or CSV – to download, store or, where truly necessary, print',
          'Digital records managed via DATEV Unternehmen online',
          'A seamless, end-to-end workflow with simple, audit-proof archiving',
          'Less paper, fewer postal runs and significantly shorter turnaround times for queries about your shipments',
        ],
        outro: null,
      },
      {
        title: 'Transparency instead of promises',
        intro:
          'We started in early 2026 and are building up our sustainability work step by step. Instead of announcing targets we cannot substantiate today, we keep it simple:',
        points: [
          'Transport data is recorded in a structured way',
          'A largely paperless way of working',
          'Information on the emissions of your shipments on request',
        ],
        outro: 'What we communicate here is meant to remain verifiable.',
      },
    ],
    imageAlt: 'Sustainability at BNP Logistics – truck-shaped lake in a forest',
    glanceTitle: 'At a glance',
    glance: [
      'The right vehicle size instead of empty capacity',
      'Consistently paperless processing',
      'DATEV Unternehmen online',
      'Emissions information on request',
    ],
    requestQuote: 'Request a quote',
    allServices: 'Our services',
    ctaTitle: 'Do you have requirements for the CO₂ footprint of your transports?',
    ctaText:
      'Talk to us – together we will assess which options are realistic for your supply chain.',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/nachhaltigkeit', languages: { de: '/nachhaltigkeit', en: '/en/nachhaltigkeit', 'x-default': '/nachhaltigkeit' } } };
}

export default function NachhaltigkeitPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Textspalte */}
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-[#3a403b]">{t.lead}</p>
            </Reveal>

            {t.blocks.map((b, i) => (
              <Reveal key={b.title} delay={0.05 + i * 0.05}>
                <h2 className="mb-4 mt-10 font-serif text-2xl font-semibold" style={{ color: 'var(--heading)' }}>
                  {b.title}
                </h2>
                <p className="mb-4 text-[#3a403b]">{b.intro}</p>
                <ul className="space-y-3">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[#3a403b]">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: GOLD }} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {b.outro ? <p className="mt-4 text-[#3a403b]">{b.outro}</p> : null}
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href={localePath(lang, '/kontakt')}
                  className="rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
                  style={{ background: GOLD, color: GREEN }}
                >
                  {t.requestQuote}
                </Link>
                <Link
                  href={localePath(lang, '/leistungen')}
                  className="rounded-md border px-6 py-3 font-semibold transition-colors hover:bg-black/5"
                  style={{ borderColor: 'var(--heading)', color: 'var(--heading)' }}
                >
                  {t.allServices}
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Bild + Kurzübersicht */}
          <div>
            <Reveal delay={0.1}>
              <ParallaxImage
                src="/images/nachhaltigkeit.jpg"
                alt={t.imageAlt}
                sizes="(max-width: 1024px) 100vw, 400px"
                className="h-64 w-full rounded-xl"
              />
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 rounded-xl border border-black/5 bg-[#f7f8f6] p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--heading)' }}>
                  {t.glanceTitle}
                </h3>
                <ul className="space-y-3">
                  {t.glance.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-sm text-[#3a403b]">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: GOLD }} />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CO₂-CTA */}
      <CtaSection lang={lang} title={t.ctaTitle} text={t.ctaText} />
    </main>
  );
}
