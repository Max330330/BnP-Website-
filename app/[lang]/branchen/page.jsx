import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { localePath } from '@/lib/i18n';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    metaTitle: 'Branchen',
    metaDescription:
      'Erfahrung in anspruchsvollen Branchen: Messe- und Eventtechnik, Ladenbau, Industriemontage, Anlagentechnik, Bergbau, Großhandel, Designprodukte und Medizintechnik.',
    eyebrow: 'Branchen',
    title: 'Erfahrung in anspruchsvollen Branchen',
    subtitle:
      'Von Messe- und Eventtechnik über Ladenbau bis Medizintechnik: Wir kennen die besonderen Anforderungen unterschiedlicher Branchen und richten unsere Lösungen danach aus.',
    highlight: 'Schwerpunkt',
    branchen: [
      { name: 'Messe- & Eventtechnik', desc: 'Termingenaue Auf- und Abbaulogistik für Messen und Events – ein Schwerpunkt unserer Arbeit.', highlight: true },
      { name: 'Ladenbau', desc: 'Sensible und terminkritische Transporte für Ladenbau-Projekte – ein weiterer Schwerpunkt.', highlight: true },
      { name: 'Industriemontage', desc: 'Versorgung von Montagestellen mit Material und Equipment, zuverlässig getaktet.' },
      { name: 'Anlagentechnik', desc: 'Transport von Komponenten und Anlagen unter technischen und organisatorischen Anforderungen.' },
      { name: 'Bergbau / Mining', desc: 'Ersatzteil- und Projektlogistik bis in entlegene Regionen – siehe Referenzprojekt.' },
      { name: 'Großhandel', desc: 'Effiziente Beschaffungs- und Distributionstransporte für den Handel.' },
      { name: 'Designprodukte', desc: 'Hochwertige und empfindliche Güter, sorgfältig verpackt und gesichert.' },
      { name: 'Medizintechnik', desc: 'Sensible Sendungen mit besonderen Anforderungen an Sicherheit und Termintreue.' },
    ],
    refEyebrow: 'Referenzprojekt',
    refTitle: 'Mining-Ersatzteillogistik Deutschland – Australien',
    refText:
      'Maßgeschneiderte See- und Luftfracht mit Ansprechpartner vor Ort in Australien, starkem Netzwerk, schnellen Reaktionszeiten und lückenloser Betreuung entlang der gesamten Lieferkette – ein Paradebeispiel für unsere Projektlogistik.',
    refCta: 'Case Study ansehen',
  },
  en: {
    metaTitle: 'Industries',
    metaDescription:
      'Experience in demanding industries: trade fair and event technology, shopfitting, industrial assembly, plant engineering, mining, wholesale, design products and medical technology.',
    eyebrow: 'Industries',
    title: 'Experience in demanding industries',
    subtitle:
      'From trade fair and event technology to shopfitting and medical technology: we know the specific requirements of different industries and align our solutions accordingly.',
    highlight: 'Core focus',
    branchen: [
      { name: 'Trade Fair & Event Technology', desc: 'On-schedule set-up and dismantling logistics for trade fairs and events – one of our core focuses.', highlight: true },
      { name: 'Shopfitting', desc: 'Sensitive, deadline-critical transports for shopfitting projects – another core focus.', highlight: true },
      { name: 'Industrial Assembly', desc: 'Supplying assembly sites with material and equipment, reliably timed.' },
      { name: 'Plant Engineering', desc: 'Transport of components and systems under demanding technical and organisational requirements.' },
      { name: 'Mining', desc: 'Spare parts and project logistics to even the most remote regions – see our reference project.' },
      { name: 'Wholesale', desc: 'Efficient procurement and distribution transports for the trade sector.' },
      { name: 'Design Products', desc: 'High-quality, delicate goods – carefully packed and secured.' },
      { name: 'Medical Technology', desc: 'Sensitive shipments with special requirements for security and punctuality.' },
    ],
    refEyebrow: 'Reference Project',
    refTitle: 'Mining Spare Parts Logistics Germany – Australia',
    refText:
      'Tailor-made sea and air freight with a local contact in Australia, a strong network, fast response times and seamless support along the entire supply chain – a prime example of our project logistics.',
    refCta: 'View case study',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/branchen', languages: { de: '/branchen', en: '/en/branchen', 'x-default': '/branchen' } } };
}

export default function BranchenPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.branchen.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.05}>
                <div
                  className="h-full rounded-xl border p-6"
                  style={{ borderColor: b.highlight ? GOLD : 'rgba(0,0,0,0.06)' }}
                >
                  {b.highlight ? (
                    <span className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold" style={{ background: '#fbf4d4', color: GREEN }}>
                      {t.highlight}
                    </span>
                  ) : (
                    <div className="mb-3 h-1 w-10 rounded-full" style={{ background: GOLD }} />
                  )}
                  <h2 className="mb-2 text-lg font-semibold" style={{ color: 'var(--heading)' }}>{b.name}</h2>
                  <p className="text-sm leading-relaxed text-[#4b524d]">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Referenz-Case */}
          <Reveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-2xl" style={{ background: GREEN }}>
              <div className="grid items-center gap-6 p-8 md:grid-cols-3 md:p-12">
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wider" style={{ color: GOLD }}>
                    {t.refEyebrow}
                  </p>
                  <h3 className="mb-3 font-serif text-2xl font-semibold text-white md:text-3xl">
                    {t.refTitle}
                  </h3>
                  <p className="text-white/80">
                    {t.refText}
                  </p>
                </div>
                <div className="flex justify-start md:justify-end">
                  <a
                    href={localePath(lang, '/referenzprojekt')}
                    className="rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
                    style={{ background: GOLD, color: GREEN }}
                  >
                    {t.refCta}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection lang={lang} />
    </main>
  );
}
