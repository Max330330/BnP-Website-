import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import WorldReachMap from '@/components/WorldReachMap';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import VehicleFleet from '@/components/VehicleFleet';
import DeferredGlobe from '@/components/DeferredGlobe';
import Memberships from '@/components/Memberships';
import { localePath } from '@/lib/i18n';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    mehrwertEyebrow: 'Ihr Mehrwert',
    mehrwertTitle: 'Die richtige Transportlösung für jede Herausforderung.',
    mehrwertText:
      'Durch unser globales Partnernetzwerk finden wir für jede Sendung den optimalen Transportweg – schnell, sicher und kosteneffizient.',
    mehrwert: [
      { title: 'Analyse bestehender Abläufe', desc: 'Wir prüfen Ihre aktuellen Transportprozesse und decken Optimierungspotenziale auf.' },
      { title: 'Transparente Frachtraten', desc: 'Marktgerechte Konditionen statt pauschaler Standardtarife – nachvollziehbar kalkuliert.' },
      { title: 'Verlässliche Laufzeiten', desc: 'Realistische Termine und aktive Überwachung entlang der gesamten Transportkette.' },
      { title: 'Entlastung interner Ressourcen', desc: 'Wir übernehmen Disposition und Koordination – Sie konzentrieren sich auf Ihr Kerngeschäft.' },
      { title: 'Effiziente & nachhaltige Lösungen', desc: 'Durchdachte Routen und Verkehrsträger für wirtschaftliche und ressourcenschonende Transporte.' },
      { title: 'Individuelle Lösungen', desc: 'Maßgeschneiderte Konzepte statt Standardschablonen – passend zu Ihrer Anforderung.' },
    ],
    reachTitle: 'Weltweit für unsere Kunden im Einsatz',
    reachText:
      'Seit unserer Gründung im Januar 2026 haben wir Sendungen in zahlreiche Länder organisiert – zu Land, zur See und in der Luft. Drehen Sie den Globus oder wechseln Sie unten zwischen Welt- und Europa-Ansicht.',
    reachDetail: 'Belieferte Länder im Detail',
    branchenEyebrow: 'Branchen',
    branchenTitle: 'Erfahrung in anspruchsvollen Branchen',
    branchen: [
      'Messe- & Eventtechnik',
      'Ladenbau',
      'Industriemontage',
      'Anlagentechnik',
      'Bergbau / Mining',
      'Großhandel',
      'Designprodukte',
      'Medizintechnik',
    ],
    refEyebrow: 'Referenzprojekt',
    refTitle: 'Mining-Ersatzteillogistik Deutschland – Australien',
    refText:
      'Maßgeschneiderte See- und Luftfracht mit Ansprechpartner vor Ort in Australien, starkem Netzwerk, schnellen Reaktionszeiten und lückenloser Betreuung entlang der gesamten Lieferkette.',
    refCta: 'Case Study ansehen',
    aboutEyebrow: 'Über uns',
    aboutTitle: 'Modern, effizient, persönlich',
    aboutText:
      'Die Bausch & Partners Logistics wurde Anfang 2026 von erfahrenen Branchenkennern mit über 20 Jahren Erfahrung im Speditions- und Transportgeschäft gegründet. Unser Anspruch: Logistik so zu denken, wie sie sein sollte – persönlich, flexibel und ohne unnötige Umwege.',
    aboutCta: 'Mehr über uns',
    stats: [
      { k: 'weltweit', v: '24/7' },
      { k: 'seit Jan 2026', v: '≈ 5.986 t' },
    ],
  },
  en: {
    mehrwertEyebrow: 'Your Advantage',
    mehrwertTitle: 'The right transport solution for every challenge.',
    mehrwertText:
      'Through our global partner network, we find the optimal transport route for every shipment – fast, secure and cost-efficient.',
    mehrwert: [
      { title: 'Analysis of existing processes', desc: 'We review your current transport processes and uncover optimisation potential.' },
      { title: 'Transparent freight rates', desc: 'Market-driven terms instead of flat standard tariffs – calculated transparently.' },
      { title: 'Reliable transit times', desc: 'Realistic schedules and active monitoring along the entire transport chain.' },
      { title: 'Relief for internal resources', desc: 'We handle dispatching and coordination – you focus on your core business.' },
      { title: 'Efficient & sustainable solutions', desc: 'Well-planned routes and transport modes for economical, resource-friendly transports.' },
      { title: 'Individual solutions', desc: 'Tailor-made concepts instead of off-the-shelf templates – matched to your requirements.' },
    ],
    reachTitle: 'Operating worldwide for our customers',
    reachText:
      'Since our founding in January 2026, we have organised shipments to numerous countries – by road, sea and air. Spin the globe or switch between world and Europe view below.',
    reachDetail: 'Countries served in detail',
    branchenEyebrow: 'Industries',
    branchenTitle: 'Experience in demanding industries',
    branchen: [
      'Trade Fair & Event Technology',
      'Shopfitting',
      'Industrial Assembly',
      'Plant Engineering',
      'Mining',
      'Wholesale',
      'Design Products',
      'Medical Technology',
    ],
    refEyebrow: 'Reference Project',
    refTitle: 'Mining Spare Parts Logistics Germany – Australia',
    refText:
      'Tailor-made sea and air freight with a local contact in Australia, a strong network, fast response times and seamless support along the entire supply chain.',
    refCta: 'View case study',
    aboutEyebrow: 'About Us',
    aboutTitle: 'Modern, efficient, personal',
    aboutText:
      'Bausch & Partners Logistics was founded in early 2026 by industry experts with more than 20 years of experience in freight forwarding and transport. Our ambition: to think logistics the way it should be – personal, flexible and without unnecessary detours.',
    aboutCta: 'More about us',
    stats: [
      { k: 'worldwide', v: '24/7' },
      { k: 'since Jan 2026', v: '≈ 5,986 t' },
    ],
  },
};

export function generateMetadata({ params }) {
  // Kanonische URL der Startseite: '/' (DE) bzw. '/en' – relativ zur metadataBase
  return { alternates: { canonical: params.lang === 'en' ? '/en' : '/', languages: { de: '/', en: '/en', 'x-default': '/' } } };
}

export default function Home({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];
  const p = (path) => localePath(lang, path);

  return (
    <main>
      <Hero lang={lang} />

      {/* Leistungen */}
      <ServicesSection lang={lang} />

      {/* Fahrzeuge */}
      <VehicleFleet lang={lang} />

      {/* Ihr Mehrwert */}
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
              {t.mehrwertEyebrow}
            </p>
            <h2 className="mb-4 max-w-3xl font-serif text-3xl font-semibold md:text-4xl" style={{ color: 'var(--heading)' }}>
              {t.mehrwertTitle}
            </h2>
            <p className="mb-12 max-w-2xl text-lg text-[#4b524d]">
              {t.mehrwertText}
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.mehrwert.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-black/5 bg-[#f7f8f6] p-6">
                  <div className="mb-3 h-1 w-10 rounded-full" style={{ background: GOLD }} />
                  <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--heading)' }}>
                    {m.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4b524d]">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Weltweite Reichweite */}
      {/* overflowX: clip – der Globus-Glow ragt seitlich (transparent) über den
          Container hinaus und würde auf schmalen Displays sonst Scrollbreite erzeugen */}
      <section id="reichweite" className="px-6 py-20 md:px-12" style={{ background: 'var(--page-2)', overflowX: 'clip' }}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mb-4 font-serif text-3xl font-semibold md:text-4xl" style={{ color: 'var(--heading)' }}>
              {t.reachTitle}
            </h2>
            <p className="mb-10 max-w-2xl text-[#4b524d]">
              {t.reachText}
            </p>
          </Reveal>

          {/* Globus + Detailkarte als ein Segment nebeneinander */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* 3D-Globus mit Frachtbögen ab Frankfurt */}
            <Reveal delay={0.1} className="min-w-0">
              <DeferredGlobe lang={lang} />
            </Reveal>

            {/* 2D-Detailkarte */}
            <Reveal delay={0.15} className="min-w-0">
              <div>
                <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
                  {t.reachDetail}
                </h3>
                <WorldReachMap lang={lang} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* Branchen */}
      <section id="branchen" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
              {t.branchenEyebrow}
            </p>
            <h2 className="mb-12 font-serif text-3xl font-semibold md:text-4xl" style={{ color: 'var(--heading)' }}>
              {t.branchenTitle}
            </h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.branchen.map((b, i) => (
              <Reveal key={b} delay={i * 0.04}>
                <div className="rounded-lg border border-black/5 px-5 py-4 text-center text-sm font-medium transition-colors hover:border-[#E2C015]" style={{ color: 'var(--heading)' }}>
                  {b}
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
                    href={p('/referenzprojekt')}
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

      {/* Über uns Teaser */}
      <section id="ueber-uns" className="px-6 py-20 md:px-12" style={{ background: 'var(--page-2)' }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
                {t.aboutEyebrow}
              </p>
              <h2 className="mb-4 font-serif text-3xl font-semibold md:text-4xl" style={{ color: 'var(--heading)' }}>
                {t.aboutTitle}
              </h2>
              <p className="mb-6 text-[#4b524d]">
                {t.aboutText}
              </p>
              <a
                href={p('/ueber-uns')}
                className="inline-flex items-center gap-2 rounded-md border px-6 py-3 font-semibold transition-colors hover:bg-[#113B24] hover:text-white"
                style={{ borderColor: 'var(--heading)', color: 'var(--heading)' }}
              >
                {t.aboutCta}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.stats.map((s) => (
                <div key={s.k} className="rounded-xl border border-black/5 bg-white p-6 text-center">
                  <div className="text-2xl font-semibold" style={{ color: 'var(--heading)' }}>{s.v}</div>
                  <div className="mt-1 text-sm text-[#6b6f6c]">{s.k}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Abschluss-CTA */}
      <CtaSection lang={lang} />

      {/* Mitgliedschaften & Verbände */}
      <Memberships lang={lang} />
    </main>
  );
}
