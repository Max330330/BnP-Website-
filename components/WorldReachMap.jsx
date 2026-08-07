'use client';

import { useEffect, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

// --- Markenfarben ---------------------------------------------------------
const GREEN = '#113B24';
const GOLD = '#E2C015';
const GOLD_HOVER = '#C5A50F';
const GRAY = '#CFD4D8';
const GRAY_HOVER = '#BCC2C6';

// Selbst gehostet (DSGVO: kein Drittserver-Request, kein Ausfallrisiko)
const TOPO_URL = '/data/countries-110m.json';

// --- Belieferte Länder (bestätigt) ---------------------------------------
// Zum Ergänzen einfach Ländernamen (Schreibweise wie world-atlas) hinzufügen.
const DELIVERED = new Set([
  'United States of America', 'Canada', 'Brazil', 'Argentina', 'Chile',
  'United Kingdom', 'Ireland', 'Portugal', 'Spain', 'France', 'Belgium',
  'Netherlands', 'Germany', 'Switzerland', 'Italy', 'Austria', 'Denmark',
  'Norway', 'Sweden', 'Finland', 'Poland', 'Czechia', 'Slovakia', 'Hungary',
  'Slovenia', 'Croatia', 'Serbia', 'Bosnia and Herz.', 'Romania', 'Bulgaria',
  'Greece', 'Estonia', 'Latvia', 'Lithuania', 'Ukraine', 'Belarus',
  'Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'W. Sahara', 'Turkey',
  'Saudi Arabia', 'United Arab Emirates', 'Kazakhstan', 'India',
  'China', 'Mongolia', 'Thailand', 'Vietnam', 'Malaysia',
  'Indonesia', 'Philippines', 'Australia', 'New Zealand',
]);

const EUROPE = new Set([
  'United Kingdom', 'Ireland', 'Portugal', 'Spain', 'France', 'Belgium',
  'Netherlands', 'Germany', 'Switzerland', 'Italy', 'Austria', 'Denmark',
  'Norway', 'Sweden', 'Finland', 'Poland', 'Czechia', 'Slovakia', 'Hungary',
  'Slovenia', 'Croatia', 'Serbia', 'Bosnia and Herz.', 'Romania', 'Bulgaria',
  'Greece', 'Estonia', 'Latvia', 'Lithuania', 'Ukraine', 'Belarus',
]);

const W = 900;
const H = 460;

const T = {
  de: {
    countries: 'Belieferte Länder',
    transported: 'Transportiert seit Jan 2026',
    world: 'Welt',
    europe: 'Europa',
    delivered: 'beliefert',
    hq: 'Standort Frankfurt',
    tonnage: '5.986 t',
  },
  en: {
    countries: 'Countries served',
    transported: 'Transported since Jan 2026',
    world: 'World',
    europe: 'Europe',
    delivered: 'served',
    hq: 'Frankfurt headquarters',
    tonnage: '5,986 t',
  },
};

export default function WorldReachMap({ lang = 'de', tonnage }) {
  const t = T[lang] || T.de;
  const tonnageValue = tonnage || t.tonnage;
  const [paths, setPaths] = useState([]);
  const [view, setView] = useState('world');
  const [euTransform, setEuTransform] = useState('translate(0,0) scale(1)');
  const [hover, setHover] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [count, setCount] = useState(0);
  const [marker, setMarker] = useState(null);
  const [euScale, setEuScale] = useState(1);
  const [lit, setLit] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch(TOPO_URL)
      .then((r) => r.json())
      .then((world) => {
        if (cancelled) return;
        const feats = feature(world, world.objects.countries).features.filter(
          (f) => f.properties.name !== 'Antarctica'
        );
        const projection = geoNaturalEarth1().fitSize([W, H], {
          type: 'FeatureCollection',
          features: feats,
        });
        const pathGen = geoPath(projection);

        let order = 0;
        setPaths(
          feats.map((f) => {
            const active = DELIVERED.has(f.properties.name);
            return {
              name: f.properties.name,
              d: pathGen(f),
              active,
              order: active ? order++ : 0,
            };
          })
        );

        // Frankfurt-Marker projizieren
        const fr = projection([8.6821, 50.1109]);
        if (fr) setMarker({ x: fr[0], y: fr[1] });

        // gestaffeltes Aufleuchten starten (Timeout = robust auch im Hintergrund-Tab)
        setTimeout(() => {
          if (!cancelled) setLit(true);
        }, 80);

        // Zähler-Animation
        const total = feats.filter((f) => DELIVERED.has(f.properties.name)).length;
        const startT = performance.now();
        const dur = 1200;
        const tick = (t) => {
          if (cancelled) return;
          const p = Math.min(1, (t - startT) / dur);
          setCount(Math.round(p * total));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        // Sicherheitsnetz: Endwert auch dann setzen, wenn rAF (Hintergrund-Tab) pausiert
        setTimeout(() => {
          if (!cancelled) setCount(total);
        }, dur + 400);

        // Europa-Zoom berechnen
        const euFeats = feats.filter((f) => EUROPE.has(f.properties.name));
        const [[x0, y0], [x1, y1]] = pathGen.bounds({
          type: 'FeatureCollection',
          features: euFeats,
        });
        const k = Math.min(7, 0.92 / Math.max((x1 - x0) / W, (y1 - y0) / H));
        const tx = (W - k * (x0 + x1)) / 2;
        const ty = (H - k * (y0 + y1)) / 2;
        setEuTransform(`translate(${tx}px, ${ty}px) scale(${k})`);
        setEuScale(k);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const onMove = (e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-wrap gap-3">
        <Stat label={t.countries} value={count} />
        <Stat label={t.transported} value={`≈ ${tonnageValue}`} />
      </div>

      <div className="mb-3 flex items-center gap-2">
        <Toggle active={view === 'world'} onClick={() => setView('world')}>
          {t.world}
        </Toggle>
        <Toggle active={view === 'europe'} onClick={() => setView('europe')}>
          {t.europe}
        </Toggle>
        <span className="ml-auto flex items-center gap-4 text-sm" style={{ color: 'var(--heading)' }}>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: GOLD }} />
            {t.delivered}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block h-3 w-3 rounded-full border border-white"
              style={{ background: 'var(--heading)' }}
            />
            {t.hq}
          </span>
        </span>
      </div>

      <div
        ref={wrapRef}
        className="relative w-full rounded-2xl border border-black/5 bg-[#f6faf8] p-2 shadow-sm md:p-4"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
          <g
            style={{
              transform: view === 'europe' ? euTransform : 'translate(0px,0px) scale(1)',
              transition: 'transform 0.7s ease',
            }}
          >
            {paths.map((p) => {
              const isHover = hover === p.name;
              const fill = p.active
                ? isHover
                  ? GOLD_HOVER
                  : GOLD
                : isHover
                ? GRAY_HOVER
                : GRAY;
              const lightStyle = p.active
                ? lit
                  ? { animation: 'bnp-light 0.5s ease both', animationDelay: `${p.order * 18}ms` }
                  : { opacity: 0.25 }
                : {};
              return (
                <path
                  key={p.name}
                  d={p.d}
                  fill={fill}
                  stroke="#fff"
                  strokeWidth={0.5}
                  strokeLinejoin="round"
                  onMouseEnter={() => setHover(p.name)}
                  style={{ cursor: 'pointer', transition: 'fill 0.15s', ...lightStyle }}
                />
              );
            })}

            {marker && (
              <g
                transform={`translate(${marker.x}, ${marker.y}) scale(${view === 'europe' ? 1 / euScale : 1})`}
                style={{ transition: 'transform 0.7s ease', pointerEvents: 'none' }}
              >
                <circle r={3} fill="none" stroke={GOLD} strokeWidth={1.2}>
                  <animate attributeName="r" values="3;15" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.7;0" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle r={3.2} fill="var(--heading)" stroke="#fff" strokeWidth={1} />
                <circle r={1.4} fill={GOLD} />
              </g>
            )}
          </g>
        </svg>

        {hover && (
          <div
            className="pointer-events-none absolute rounded-md px-2 py-1 text-xs"
            style={{
              left: pos.x + 12,
              top: pos.y + 12,
              background: '#fff',
              border: '0.5px solid #d8dde0',
              color: GREEN,
              whiteSpace: 'nowrap',
              boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            }}
          >
            {hover}
            {DELIVERED.has(hover) ? ` • ${t.delivered}` : ''}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div
      className="min-w-[150px] rounded-lg px-4 py-3"
      style={{ background: 'var(--surface-2)' }}
    >
      <div className="text-[13px]" style={{ color: 'var(--text-soft)' }}>
        {label}
      </div>
      <div className="text-2xl font-medium" style={{ color: 'var(--heading)' }}>
        {value}
      </div>
    </div>
  );
}

function Toggle({ active, children, ...props }) {
  return (
    <button
      {...props}
      className="rounded-md px-4 py-1.5 text-sm transition-colors"
      style={{
        background: active ? GREEN : 'transparent',
        color: active ? '#fff' : 'var(--heading)',
        border: '1px solid var(--heading)',
      }}
    >
      {children}
    </button>
  );
}
