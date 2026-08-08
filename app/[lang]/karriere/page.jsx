import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';

const T = {
  de: {
    metaTitle: 'Karriere',
    metaDescription:
      'Karriere bei Bausch & Partners Logistics: Werden Sie Teil eines modernen, international arbeitenden Speditionsteams in Frankfurt am Main.',
    eyebrow: 'Unternehmen',
    title: 'Karriere bei BNP Logistics',
    subtitle:
      'Wachsen Sie mit uns – in einem modernen, international arbeitenden Speditionsteam im Herzen von Frankfurt.',
    heading: 'Aktuell sind keine Stellen ausgeschrieben',
    text:
      'Wir wachsen stetig – Stellenangebote veröffentlichen wir an dieser Stelle. Sie möchten uns schon jetzt überzeugen? Wir freuen uns über Initiativbewerbungen von Menschen, die internationale Logistik mit Sorgfalt und Eigeninitiative gestalten wollen.',
    cta: 'Initiativbewerbung senden',
    mailSubject: 'Initiativbewerbung',
  },
  en: {
    metaTitle: 'Careers',
    metaDescription:
      'Careers at Bausch & Partners Logistics: become part of a modern, internationally operating freight forwarding team in Frankfurt am Main.',
    eyebrow: 'Company',
    title: 'Careers at BNP Logistics',
    subtitle:
      'Grow with us – in a modern, internationally operating freight forwarding team in the heart of Frankfurt.',
    heading: 'No vacancies at the moment',
    text:
      'We are growing steadily – job openings will be published here. Want to convince us already? We welcome speculative applications from people who want to shape international logistics with care and initiative.',
    cta: 'Send speculative application',
    mailSubject: 'Speculative application',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/karriere', languages: { de: '/karriere', en: '/en/karriere', 'x-default': '/karriere' } } };
}

export default function KarrierePage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="mb-4 font-serif text-2xl font-semibold md:text-3xl" style={{ color: 'var(--heading)' }}>
              {t.heading}
            </h2>
            <p className="mb-6 text-[#4b524d]">{t.text}</p>
            <a
              href={`mailto:team@bnp-logistics.com?subject=${encodeURIComponent(t.mailSubject)}`}
              className="inline-block rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: '#E2C015', color: '#113B24' }}
            >
              {t.cta}
            </a>
          </Reveal>
        </div>
      </section>

      <CtaSection lang={lang} />
    </main>
  );
}
