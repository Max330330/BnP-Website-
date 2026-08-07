import Reveal from '@/components/Reveal';

const GREEN = '#113B24';
const GOLD = '#E2C015';

// Rad mit goldener Nabe
function Wheel({ cx }) {
  return (
    <g>
      <circle cx={cx} cy={54} r={7} fill="#fff" />
      <circle cx={cx} cy={54} r={2.4} fill={GOLD} stroke="none" />
    </g>
  );
}

const svgProps = {
  viewBox: '0 0 170 70',
  fill: 'none',
  stroke: 'var(--heading)',
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
  className: 'h-16 w-full',
};

// Minimalistische Lkw-Silhouetten – optisch nach Größe skaliert.
const VEHICLES = [
  {
    t: '3,5 t',
    name: 'Sprinter',
    svg: (
      <svg {...svgProps}>
        <path d="M52,54 V32 Q52,28 56,28 H94 Q100,28 104,33 L114,45 Q116,47 116,50 V54 Z" fill="#fff" />
        <path d="M96,33 H102 L110,44 H96 Z" fill={GOLD} stroke="none" />
        <Wheel cx={68} />
        <Wheel cx={104} />
      </svg>
    ),
  },
  {
    t: '7,5 t',
    name: 'Lkw (Solo)',
    svg: (
      <svg {...svgProps}>
        <path d="M44,54 V38 Q44,35 47,35 H58 V54 Z" fill="#fff" />
        <rect x="58" y="28" width="62" height="26" rx="2" fill="#fff" />
        <rect x="47" y="38" width="9" height="7" fill={GOLD} stroke="none" />
        <Wheel cx={54} />
        <Wheel cx={106} />
      </svg>
    ),
  },
  {
    t: '12 t',
    name: 'Lkw (Solo)',
    svg: (
      <svg {...svgProps}>
        <path d="M42,54 V36 Q42,33 45,33 H58 V54 Z" fill="#fff" />
        <rect x="58" y="24" width="74" height="30" rx="2" fill="#fff" />
        <rect x="45" y="36" width="10" height="8" fill={GOLD} stroke="none" />
        <Wheel cx={52} />
        <Wheel cx={116} />
      </svg>
    ),
  },
  {
    t: '18 t',
    name: 'Lkw (Solo)',
    svg: (
      <svg {...svgProps}>
        <path d="M40,54 V34 Q40,31 43,31 H58 V54 Z" fill="#fff" />
        <rect x="58" y="20" width="86" height="34" rx="2" fill="#fff" />
        <rect x="44" y="34" width="11" height="9" fill={GOLD} stroke="none" />
        <Wheel cx={50} />
        <Wheel cx={116} />
        <Wheel cx={132} />
      </svg>
    ),
  },
  {
    t: '26 t',
    name: 'Lkw (3-Achser)',
    svg: (
      <svg {...svgProps}>
        <path d="M38,54 V32 Q38,29 41,29 H56 V54 Z" fill="#fff" />
        <rect x="56" y="18" width="96" height="36" rx="2" fill="#fff" />
        <rect x="42" y="32" width="11" height="9" fill={GOLD} stroke="none" />
        <Wheel cx={48} />
        <Wheel cx={120} />
        <Wheel cx={138} />
      </svg>
    ),
  },
  {
    t: '40 t',
    name: 'Sattelzug',
    svg: (
      <svg {...svgProps}>
        <path d="M34,54 V34 Q34,31 37,31 H52 V54 Z" fill="#fff" />
        <rect x="56" y="20" width="100" height="32" rx="2" fill="#fff" />
        <rect x="40" y="34" width="11" height="9" fill={GOLD} stroke="none" />
        <Wheel cx={46} />
        <Wheel cx={64} />
        <Wheel cx={78} />
        <Wheel cx={126} />
        <Wheel cx={142} />
      </svg>
    ),
  },
];

const T = {
  de: {
    eyebrow: 'Fahrzeuge',
    title: 'Für jede Sendung die passende Fahrzeuggröße',
    text: 'Vom Sprinter bis zum Sattelzug stellen wir für jede Anforderung die passende Fahrzeuglösung bereit.',
    names: { sprinter: 'Sprinter', solo: 'Lkw (Solo)', threeAxle: 'Lkw (3-Achser)', semi: 'Sattelzug' },
  },
  en: {
    eyebrow: 'Vehicles',
    title: 'The right vehicle size for every shipment',
    text: 'From vans to full trucks, we provide the right vehicle solution for every requirement.',
    names: { sprinter: 'Van', solo: 'Rigid truck', threeAxle: 'Rigid truck (3-axle)', semi: 'Articulated truck' },
  },
};

export default function VehicleFleet({ lang = 'de' }) {
  const t = T[lang] || T.de;
  const nameFor = (name) =>
    ({ 'Sprinter': t.names.sprinter, 'Lkw (Solo)': t.names.solo, 'Lkw (3-Achser)': t.names.threeAxle, 'Sattelzug': t.names.semi }[name] || name);

  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--gold-ink)' }}>
            {t.eyebrow}
          </p>
          <h2 className="mb-4 font-serif text-2xl font-semibold md:text-3xl" style={{ color: 'var(--heading)' }}>
            {t.title}
          </h2>
          <p className="mb-10 max-w-2xl text-[#4b524d]">
            {t.text}
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {VEHICLES.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-black/5 bg-white p-5 text-center transition-colors hover:border-[#E2C015]">
                <div className="mb-3 flex h-16 items-center justify-center">{v.svg}</div>
                <div className="text-lg font-semibold" style={{ color: 'var(--heading)' }}>{v.t}</div>
                <div className="mt-0.5 text-xs text-[#6b6f6c]">{nameFor(v.name)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
