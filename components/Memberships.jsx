import Reveal from '@/components/Reveal';

const GOLD = '#E2C015';

// Verbände / Mitgliedschaften.
// Neues Logo hinzufügen:
//   1) Datei (SVG bevorzugt, sonst PNG mit transparentem Hintergrund) in
//      /public/verbaende/ ablegen, z. B. /public/verbaende/dslv.svg
//   2) hier einen Eintrag ergänzen: { src: '/verbaende/dslv.svg', alt: 'DSLV', href: 'https://…' }
//   href ist optional (Logo wird dann verlinkt).
const VERBAENDE = [
  {
    src: '/verbaende/DSLV-Logo_Vektor.svg',
    alt: 'DSLV – Deutscher Speditions- und Logistikverband',
    href: 'https://www.dslv.org',
  },
  {
    src: '/verbaende/Logo_SLV_WEB.png',
    alt: 'SLV – Speditions- und Logistikverband',
    href: 'https://www.slv-spediteure.de',
  },
];

const T = {
  de: { eyebrow: 'Mitgliedschaften & Verbände', title: 'Teil eines starken Netzwerks' },
  en: { eyebrow: 'Memberships & Associations', title: 'Part of a strong network' },
};

export default function Memberships({ lang = 'de' }) {
  const t = T[lang] || T.de;

  return (
    <section className="px-6 py-16 md:px-12" style={{ background: 'var(--page-2)' }}>
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
            {t.eyebrow}
          </p>
          <h2 className="mb-10 font-serif text-2xl font-semibold md:text-3xl" style={{ color: 'var(--heading)' }}>
            {t.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {VERBAENDE.map((v, i) => {
              const chip = (
                // Weißer Chip: Logos bleiben in Hell- und Dunkelmodus gut lesbar.
                <div
                  className="flex h-20 min-w-[180px] items-center justify-center rounded-xl border border-black/5 px-8 shadow-sm transition-transform hover:-translate-y-0.5"
                  style={{ background: '#ffffff' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.src} alt={v.alt} className="max-h-12 w-auto" />
                </div>
              );
              return v.href ? (
                <a key={i} href={v.href} target="_blank" rel="noopener noreferrer">
                  {chip}
                </a>
              ) : (
                <div key={i}>{chip}</div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
