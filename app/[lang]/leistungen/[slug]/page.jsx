import Link from 'next/link';
import ParallaxImage from '@/components/ParallaxImage';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { SERVICES, getService, locService } from '@/lib/services';
import { LOCALES, localePath } from '@/lib/i18n';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    eyebrow: 'Leistung',
    weDo: 'Das übernehmen wir für Sie',
    requestQuote: 'Angebot anfragen',
    allServices: 'Alle Leistungen',
    otherServices: 'Weitere Leistungen',
  },
  en: {
    eyebrow: 'Service',
    weDo: 'What we take care of for you',
    requestQuote: 'Request a quote',
    allServices: 'All services',
    otherServices: 'Other services',
  },
};

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => SERVICES.map((s) => ({ lang, slug: s.slug })));
}

export function generateMetadata({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const service = locService(getService(params.slug), lang);
  if (!service) return {};
  return {
    title: service.title,
    description: service.meta,
    alternates: { canonical: (lang === 'en' ? '/en' : '') + '/leistungen/' + params.slug, languages: { de: '/leistungen/' + params.slug, en: '/en/leistungen/' + params.slug, 'x-default': '/leistungen/' + params.slug } },
  };
}

export default function ServiceDetailPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];
  const raw = getService(params.slug);
  if (!raw) notFound();
  const service = locService(raw, lang);

  const others = SERVICES.filter((s) => s.slug !== service.slug).map((s) => locService(s, lang));

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={service.title} subtitle={service.tagline} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-[#3a403b]">{service.intro}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mb-5 mt-10 font-serif text-2xl font-semibold" style={{ color: 'var(--heading)' }}>
                {t.weDo}
              </h2>
              <ul className="space-y-3">
                {service.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[#3a403b]">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: GOLD }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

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

          <div>
            <Reveal delay={0.1}>
              <ParallaxImage
                src={service.image}
                alt={service.title}
                sizes="(max-width: 1024px) 100vw, 400px"
                className="h-64 w-full rounded-xl"
              />
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 rounded-xl border border-black/5 bg-[#f7f8f6] p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--heading)' }}>
                  {t.otherServices}
                </h3>
                <ul className="space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={localePath(lang, `/leistungen/${o.slug}`)}
                        className="flex items-center justify-between text-sm text-[#3a403b] transition-colors hover:text-[#113B24]"
                      >
                        <span>{o.title}</span>
                        <span style={{ color: 'var(--gold-ink)' }}>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection lang={lang} />
    </main>
  );
}
