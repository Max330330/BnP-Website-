import Reveal from '@/components/Reveal';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    title: 'Bereit für Ihren nächsten Transport?',
    text: 'Fordern Sie unverbindlich ein Angebot an – wir melden uns kurzfristig.',
    cta: 'Angebot anfragen',
  },
  en: {
    title: 'Ready for your next shipment?',
    text: 'Request a non-binding quote – we will get back to you shortly.',
    cta: 'Request a quote',
  },
};

// Wiederverwendbare Abschluss-CTA (Briefing: „Bereit für Ihren nächsten Transport?").
export default function CtaSection({ lang = 'de', title, text }) {
  const t = T[lang] || T.de;
  const prefix = lang === 'en' ? '/en' : '';

  return (
    <section className="px-6 py-24 md:px-12" style={{ background: GREEN }}>
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">{title || t.title}</h2>
          <p className="mb-8 text-lg text-white/80">{text || t.text}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`${prefix}/kontakt`}
              className="rounded-md px-7 py-3.5 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: GOLD, color: GREEN }}
            >
              {t.cta}
            </a>
            <a
              href="tel:+496934878558"
              className="rounded-md border border-white/70 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              +49 69 34878558
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
