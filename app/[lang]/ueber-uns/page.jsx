import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';

const GREEN = '#113B24';
const GOLD = '#E2C015';

// Team – Foto in /public/images als team-<name>.png ablegen; ohne Foto wird ein
// Initialen-Platzhalter gezeigt (image: null), bis das Bild nachgereicht wird.
const TEAM = [
  {
    name: 'Maximilian Bausch',
    image: '/images/team-maximilian-bausch.png',
    role: { de: 'CEO', en: 'CEO' },
    tel: '+49 69 3487 8558',
    email: 'max.bausch@bnp-logistics.com',
  },
  {
    name: 'Ute Hainbach',
    image: '/images/team-ute-hainbach.png',
    role: { de: 'Director Key Accounts', en: 'Director Key Accounts' },
    tel: '+49 69 3487 8556',
    email: 'ute.hainbach@bnp-logistics.com',
  },
  {
    name: 'Erol Schnarr',
    image: '/images/team-erol-schnarr.png',
    role: {
      de: 'Business Development Manager · Gefahrgutbeauftragter',
      en: 'Business Development Manager · Dangerous Goods Safety Adviser',
    },
    tel: '+49 69 3487 7855',
    email: 'erol.schnarr@bnp-logistics.com',
  },
  {
    name: 'Marcel Fuchs',
    image: '/images/team-marcel-fuchs.png',
    role: { de: 'Disposition', en: 'Dispatch' },
    tel: '+49 69 3487 8572',
    email: 'marcel.fuchs@bnp-logistics.com',
  },
];

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('');
}

const T = {
  de: {
    metaTitle: 'Über uns',
    metaDescription:
      'Bausch & Partners Logistics ist eine Spedition aus Frankfurt: modern, effizient und persönlich – mit festem Ansprechpartner und geprüftem internationalem Netzwerk.',
    eyebrow: 'Über uns',
    title: 'Modern, effizient, persönlich',
    subtitle:
      'Bausch & Partners Logistics ist eine international tätige Spedition aus Frankfurt am Main – mit dem passenden Partner für jeden Auftrag und einem festen Ansprechpartner, der Ihre Sendung von Anfang bis Ende begleitet.',
    teamEyebrow: 'Unser Team',
    teamTitle: 'Die Menschen hinter Ihren Transporten',
    teamText:
      'Kurze Wege, klare Zuständigkeiten: Bei uns wissen Sie immer, wer Ihre Sendung betreut.',
    profileTitle: 'Maximale Flexibilität, volle Verantwortung',
    profileP1:
      'Die Bausch & Partners Logistics wurde Anfang 2026 von erfahrenen Branchenkennern mit über 20 Jahren Erfahrung im Speditions- und Transportgeschäft gegründet. Unser Anspruch: Logistik so zu denken, wie sie sein sollte – persönlich, flexibel und ohne unnötige Umwege.',
    profileP2:
      'Für jeden Auftrag wählen wir gezielt den passenden Partner aus unserem geprüften, internationalen Netzwerk aus. Das macht uns flexibel und erlaubt uns, für jede Anforderung die richtige Lösung zu finden – statt Sie in starre Strukturen zu zwängen. Von der Auftragsannahme über Disposition und Kapazitätsplanung bis zur Zustellung behalten wir dabei jeden Schritt im Blick. Mit festem Ansprechpartner und aktiven Statusupdates wissen Sie jederzeit, woran Sie sind.',
    profileP3:
      'Flache Hierarchien und kurze Entscheidungswege machen uns schnell und verlässlich: Entscheidungen treffen wir direkt – ohne lange Freigabeketten. Und durch unseren Standort unmittelbar am Frankfurter Flughafen sind wir genau dort, wo internationale Warenströme zusammenlaufen.',
    stats: [
      { v: '24/7', k: 'weltweit erreichbar' },
      { v: '≈ 5.986 t', k: 'seit Jan 2026' },
    ],
  },
  en: {
    metaTitle: 'About Us',
    metaDescription:
      'Bausch & Partners Logistics is a freight forwarder from Frankfurt: modern, efficient and personal – with a dedicated contact person and a vetted international network.',
    eyebrow: 'About Us',
    title: 'Modern, efficient, personal',
    subtitle:
      'Bausch & Partners Logistics is an internationally operating freight forwarder from Frankfurt am Main – with the right partner for every order and a dedicated contact person who accompanies your shipment from start to finish.',
    teamEyebrow: 'Our Team',
    teamTitle: 'The people behind your transports',
    teamText:
      'Short paths, clear responsibilities: with us, you always know who is looking after your shipment.',
    profileTitle: 'Maximum flexibility, full responsibility',
    profileP1:
      'Bausch & Partners Logistics was founded in early 2026 by industry experts with more than 20 years of experience in freight forwarding and transport. Our ambition: to think logistics the way it should be – personal, flexible and without unnecessary detours.',
    profileP2:
      'For every order, we deliberately select the right partner from our vetted international network. This keeps us flexible and allows us to find the right solution for every requirement – instead of forcing you into rigid structures. From order intake through dispatching and capacity planning to delivery, we keep an eye on every step. With a dedicated contact person and proactive status updates, you always know where you stand.',
    profileP3:
      'Flat hierarchies and short decision-making paths make us fast and dependable: we make decisions directly – without long approval chains. And thanks to our location right next to Frankfurt Airport, we are exactly where international flows of goods converge.',
    stats: [
      { v: '24/7', k: 'available worldwide' },
      { v: '≈ 5,986 t', k: 'since Jan 2026' },
    ],
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/ueber-uns', languages: { de: '/ueber-uns', en: '/en/ueber-uns', 'x-default': '/ueber-uns' } } };
}

export default function UeberUnsPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      {/* Team */}
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
              {t.teamEyebrow}
            </p>
            <h2 className="mb-4 font-serif text-2xl font-semibold md:text-3xl" style={{ color: 'var(--heading)' }}>
              {t.teamTitle}
            </h2>
            <p className="mb-10 max-w-2xl text-[#4b524d]">{t.teamText}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="group h-full overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition-transform hover:-translate-y-1">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={`${m.name} – ${m.role[lang]}`}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 50vw, 560px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center"
                        style={{ background: 'linear-gradient(160deg, #113B24 0%, #1B5033 100%)' }}
                      >
                        <span className="font-serif text-5xl font-semibold" style={{ color: GOLD }}>
                          {initials(m.name)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 text-center">
                    <div className="font-semibold" style={{ color: 'var(--heading)' }}>{m.name}</div>
                    <div className="mt-0.5 text-sm text-[#6b6f6c]">{m.role[lang]}</div>
                    <div className="mt-3 space-y-1 border-t border-black/5 pt-3 text-sm">
                      <a
                        href={`tel:${m.tel.replace(/\s/g, '')}`}
                        className="block text-[#3a403b] transition-colors hover:text-[#113B24] hover:underline"
                      >
                        {m.tel}
                      </a>
                      <a
                        href={`mailto:${m.email}`}
                        className="block break-all text-[#3a403b] transition-colors hover:text-[#113B24] hover:underline"
                      >
                        {m.email}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kurzprofil */}
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="mb-4 font-serif text-2xl font-semibold md:text-3xl" style={{ color: 'var(--heading)' }}>
                {t.profileTitle}
              </h2>
              <p className="mb-4 text-[#3a403b]">{t.profileP1}</p>
              <p className="mb-4 text-[#3a403b]">{t.profileP2}</p>
              <p className="text-[#3a403b]">{t.profileP3}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {t.stats.map((s) => (
                <div key={s.k} className="rounded-xl border border-black/5 bg-[#f7f8f6] p-5 text-center">
                  <div className="text-xl font-semibold" style={{ color: 'var(--heading)' }}>{s.v}</div>
                  <div className="mt-1 text-xs text-[#6b6f6c]">{s.k}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection lang={lang} />
    </main>
  );
}
