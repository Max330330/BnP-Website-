'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { feature } from 'topojson-client';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { HOME, DESTINATIONS } from '@/lib/destinations';

const GOLD = '#E2C015';
// Selbst gehostet (DSGVO: kein Drittserver-Request, kein Ausfallrisiko)
const TOPO_URL = '/data/countries-110m.json';

// react-globe.gl nutzt WebGL/window → nur im Browser laden (kein SSR).
const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });

// Belieferte Länder (Schreibweise wie im world-atlas-Datensatz)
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

const T = {
  de: { delivered: 'beliefert', loading: 'Globus wird geladen …' },
  en: { delivered: 'served', loading: 'Loading globe …' },
};

// Kamerahöhe 2.0 → die Kugel füllt ~76 % der (quadratischen) Canvas-Kante.
// Darauf sind die CSS-Lichtschichten abgestimmt (SPHERE_INSET in Prozent).
const ALTITUDE = 2.0;
const SPHERE_INSET = 12; // (100 % − 76 %) / 2

export default function FreightGlobe({ lang = 'de' }) {
  const t = T[lang] || T.de;
  const wrapRef = useRef(null);
  const globeRef = useRef(null);
  // size = 0, bis die echte Containerbreite gemessen ist – der Globus wird
  // erst dann gerendert. Ein fester Startwert (früher 560) sprengte auf
  // schmalen Displays die Spalte und schnitt Globus UND Karte ab.
  const [size, setSize] = useState(0);
  const [material, setMaterial] = useState(null);
  const [ready, setReady] = useState(false);

  // Containerbreite messen (responsive) – die Kugel ist quadratisch
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setSize(Math.round(Math.min(620, w)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Performance-Kern: Die Länder werden EINMAL in eine Textur gebacken statt
  // als 175 einzelne 3D-Polygone gerendert. Die Kugel ist dadurch ein einziges
  // Zeichenobjekt pro Frame (~90 % weniger Draw-Calls) – erst das macht
  // flüssiges Scrollen neben dem laufenden Globus möglich.
  useEffect(() => {
    let on = true;
    Promise.all([import('three'), fetch(TOPO_URL).then((r) => r.json())])
      .then(([THREE, topo]) => {
        if (!on) return;
        const feats = feature(topo, topo.objects.countries).features.filter(
          (f) => f.properties.name !== 'Antarctica'
        );

        // Auf Mobilgeräten reicht die halbe Texturauflösung – die Kugel ist
        // dort ohnehin nur ~330 px groß. Halbiert Bake-Zeit und GPU-Speicher.
        const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
        const w = isSmall ? 1024 : 2048;
        const h = w / 2;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // Ozean: fast schwarzgrün – ruhige Basis für die Lichtschichten
        ctx.fillStyle = '#08150e';
        ctx.fillRect(0, 0, w, h);

        // Äquirektangulare Projektion, exakt auf die Kugel-UVs abgestimmt
        const projection = geoEquirectangular()
          .translate([w / 2, h / 2])
          .scale(w / (2 * Math.PI));
        const path = geoPath(projection, ctx);

        // Nicht belieferte Länder: entsättigt und dezent
        ctx.beginPath();
        feats.forEach((f) => {
          if (!DELIVERED.has(f.properties.name)) path(f);
        });
        ctx.fillStyle = 'rgba(150,168,156,0.20)';
        ctx.fill();

        // Belieferte Länder: gedämpftes Gold
        ctx.beginPath();
        feats.forEach((f) => {
          if (DELIVERED.has(f.properties.name)) path(f);
        });
        ctx.fillStyle = 'rgba(226,192,21,0.60)';
        ctx.fill();

        // Feine Landesgrenzen (Linienstärke an Texturauflösung koppeln)
        ctx.beginPath();
        feats.forEach((f) => path(f));
        ctx.strokeStyle = 'rgba(255,255,255,0.10)';
        ctx.lineWidth = 1.2 * (w / 2048);
        ctx.stroke();

        const tex = new THREE.CanvasTexture(canvas);
        if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        setMaterial(
          new THREE.MeshPhongMaterial({ map: tex, emissive: 0x04100a, emissiveIntensity: 0.65, shininess: 8 })
        );
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, []);

  const arcs = useMemo(
    () =>
      DESTINATIONS.map((d) => ({
        startLat: HOME.lat,
        startLng: HOME.lng,
        endLat: d.lat,
        endLng: d.lng,
        name: d.name,
      })),
    []
  );

  const points = useMemo(
    () => [{ ...HOME, hub: true }, ...DESTINATIONS.map((d) => ({ ...d, hub: false }))],
    []
  );

  const onReady = () => {
    const g = globeRef.current;
    if (!g) return;
    const c = g.controls();
    c.autoRotate = true;
    c.autoRotateSpeed = 0.5;
    c.enableZoom = false;
    c.minDistance = 200;
    c.maxDistance = 600;
    g.pointOfView({ lat: 22, lng: 14, altitude: ALTITUDE }, 0);
    // Retina-Auflösung begrenzen (Performance) – 1.2 statt 1.5 spart ~35 % Pixel
    try {
      const r = g.renderer();
      if (r?.setPixelRatio) r.setPixelRatio(Math.min(1.2, window.devicePixelRatio || 1));
    } catch {}
    // Pausiert starten: Der Globus wird im Browser-Leerlauf vorgeladen; die
    // Render-Schleife startet erst, wenn er wirklich ins Sichtfeld kommt.
    try {
      const c2 = g.controls();
      if (c2) c2.autoRotate = false;
      g.pauseAnimation();
    } catch {}
    setReady(true);
  };

  // Render-Schleife NUR über Sichtbarkeit steuern (IntersectionObserver).
  // Bewusst KEIN scroll-Listener: Pause/Resume pro Scroll-Event erzeugt genau
  // die Long Tasks mitten im Scrollen, die die Seite ruckeln lassen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !ready) return;
    let running = null; // idempotent: redundante pause/resume-Aufrufe vermeiden

    const setRunning = (run) => {
      if (run === running) return;
      const g = globeRef.current;
      if (!g) return;
      try {
        const c = g.controls();
        if (c) c.autoRotate = run;
        if (run) g.resumeAnimation();
        else g.pauseAnimation();
        running = run;
      } catch {}
    };

    const io = new IntersectionObserver(
      (entries) => setRunning(entries.some((e) => e.isIntersecting)),
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => io.disconnect();
  }, [ready]);

  const sphereInset = `${SPHERE_INSET}%`;

  return (
    <div ref={wrapRef} className="flex w-full justify-center">
      {/* isolation begrenzt den Compositing-Scope auf diesen Wrapper.
          Breite rein über CSS (nie breiter als der Container) – die gemessene
          Pixelgröße steuert nur die Canvas-Auflösung des Globus. */}
      <div
        className="relative w-full"
        style={{ maxWidth: 620, aspectRatio: '1 / 1', isolation: 'isolate' }}
      >
        {/* Weicher Glow HINTER der Kugel – radial-gradient statt box-shadow:
            wird einmal gerastert und ist beim Scrollen praktisch kostenlos */}
        <div
          className="pointer-events-none absolute"
          style={{
            inset: '-15%',
            // closest-side: der Verlauf endet garantiert VOR jeder Kante auf
            // voller Transparenz – sonst zeichnet sich das Div als Kasten ab
            background:
              'radial-gradient(circle closest-side at 50% 58%, rgba(226,192,21,0.28) 0%, rgba(17,59,36,0.10) 55%, transparent 100%)',
          }}
        />

        {!ready && (
          <div className="absolute inset-0 z-10 flex items-center justify-center text-sm" style={{ color: 'var(--text-soft)' }}>
            {t.loading}
          </div>
        )}

        {material && size > 0 && (
        <Globe
          ref={globeRef}
          width={size}
          height={size}
          rendererConfig={{ powerPreference: 'high-performance' }}
          backgroundColor="rgba(0,0,0,0)"
          globeMaterial={material}
          showAtmosphere
          atmosphereColor={GOLD}
          atmosphereAltitude={0.13}
          onGlobeReady={onReady}
          // Frachtbögen ab Frankfurt
          arcsData={arcs}
          arcStartLat={(d) => d.startLat}
          arcStartLng={(d) => d.startLng}
          arcEndLat={(d) => d.endLat}
          arcEndLng={(d) => d.endLng}
          arcColor={() => ['rgba(226,192,21,0.05)', 'rgba(226,192,21,0.95)']}
          arcStroke={0.5}
          arcAltitudeAutoScale={0.45}
          arcDashLength={0.4}
          arcDashGap={0.6}
          arcDashInitialGap={() => Math.random()}
          arcDashAnimateTime={2600}
          arcLabel={(d) => `Frankfurt → ${d.name}`}
          // Punkte – zu EINER Geometrie zusammengefasst (weniger Draw-Calls)
          pointsMerge={true}
          pointsData={points}
          pointLat={(d) => d.lat}
          pointLng={(d) => d.lng}
          pointColor={(d) => (d.hub ? '#ffffff' : GOLD)}
          pointAltitude={0.015}
          pointRadius={(d) => (d.hub ? 0.7 : 0.28)}
          pointLabel={(d) => d.name}
          // Pulsierender Ring auf Frankfurt
          ringsData={[HOME]}
          ringLat={(d) => d.lat}
          ringLng={(d) => d.lng}
          ringColor={() => (t2) => `rgba(255,255,255,${1 - t2})`}
          ringMaxRadius={4}
          ringPropagationSpeed={2.2}
          ringRepeatPeriod={1000}
        />
        )}

        {/* Licht AUF der Kugel: goldener Horizont unten, dunkelgrüne Atmosphäre
            oben, heller Kantenschimmer – EIN normal geblendeter Layer (kein
            mix-blend-mode: der zwang den Compositor zu einem teuren Extra-Pass
            pro Frame und war eine Hauptursache des Scroll-Ruckelns) */}
        <div
          className="pointer-events-none absolute rounded-full"
          style={{
            inset: sphereInset,
            boxShadow:
              'inset 0 -5.5rem 3.8rem -4.2rem rgba(226,192,21,0.70), inset 0 -2.6rem 2.2rem -2rem rgba(255,240,150,0.55), inset 0 6.5rem 6.5rem -2.5rem rgba(17,59,36,0.45), inset 0 2rem 3rem -2.4rem rgba(224,240,232,0.35)',
          }}
        />
      </div>
    </div>
  );
}
