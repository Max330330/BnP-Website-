import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { SERVICES, locService } from '@/lib/services';
import { localePath } from '@/lib/i18n';

const GREEN = '#113B24';

const T = {
  de: {
    metaTitle: 'Leistungen',
    metaDescription:
      'Das volle Leistungsspektrum von Bausch & Partners Logistics: Landverkehr, Seefracht, Luftfracht, Gefahrguttransporte, Expresslogistik, On Board Courier und Zollabfertigung.',
    eyebrow: 'Leistungen',
    title: 'Ihr Transport – über alle Verkehrsträger organisiert',
    subtitle:
      'Als Spedition wählen wir für jeden Auftrag den passenden Partner aus einem geprüften, internationalen Netzwerk – zu Land, zur See und in der Luft.',
    more: 'Mehr erfahren →',
  },
  en: {
    metaTitle: 'Services',
    metaDescription:
      'The full range of services from Bausch & Partners Logistics: road transport, sea freight, air freight, dangerous goods, express logistics, on board courier and customs clearance.',
    eyebrow: 'Services',
    title: 'Your transport – organised across all modes',
    subtitle:
      'As a freight forwarder, we select the right partner for every order from a vetted international network – by road, sea and air.',
    more: 'Learn more →',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/leistungen', languages: { de: '/leistungen', en: '/en/leistungen', 'x-default': '/leistungen' } } };
}

export default function LeistungenPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((raw, i) => {
              const s = locService(raw, lang);
              return (
                <Reveal key={s.slug} delay={i * 0.06}>
                  <Link
                    href={localePath(lang, `/leistungen/${s.slug}`)}
                    className="group block h-full overflow-hidden rounded-xl"
                  >
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(17,59,36,0.10) 0%, rgba(17,59,36,0.85) 100%)',
                        }}
                      />
                      <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                        <h2 className="text-lg font-medium">{s.title}</h2>
                      </div>
                    </div>
                    <div className="rounded-b-xl border border-t-0 border-black/5 p-5">
                      <p className="text-sm leading-relaxed text-[#4b524d]">{s.tagline}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--heading)' }}>
                        {t.more}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection lang={lang} />
    </main>
  );
}
