# BNP Logistics — Website-Komponenten (Next.js)

Fertige React-Komponenten in den Markenfarben von Bausch & Partners
(Grün `#113B24`, Grau `#B4B4B4`, Gold-Akzent `#E2C015`). Sie bilden die
wichtigsten Effekte und Bausteine der Referenzseite nach.

## 1. Installation

Im Next.js-Projekt (App Router) einmalig die Abhängigkeiten installieren:

```bash
npm install framer-motion d3-geo topojson-client
```

Dann den Ordner `components/` ins Projekt kopieren. Tailwind CSS sollte
eingerichtet sein (Marken-Farben sind direkt in den Komponenten hinterlegt,
es ist also keine zusätzliche Tailwind-Konfiguration nötig).

## 2. Komponenten & Bezug zur Referenz

| Komponente | Was sie macht | Referenz-Vorbild |
|---|---|---|
| `WorldReachMap.jsx` | Interaktive Weltkarte, belieferte Länder in Gold, Welt/Europa-Umschaltung, Hover-Tooltip, hochzählende Kennzahlen | „Operational Footprint"-Karte |
| `Hero.jsx` | Vollbild-Hero mit Video-Hintergrund, grünem Verlauf, gestaffelt einblendendem Text, zwei CTAs | Hero mit Hintergrundvideo |
| `ServicesSection.jsx` | Nummeriertes Leistungs-Grid, Bild-Hover-Zoom, Text erscheint beim Überfahren, Scroll-Einblendung | „Core Solutions"-Kacheln |
| `LogoMarquee.jsx` | Endlos laufendes Logo-/Zertifikatsband | Zertifikats-Laufband |
| `Reveal.jsx` | Wrapper, der beliebige Inhalte beim Scrollen sanft einblendet | Scroll-Animationen der ganzen Seite |

## 3. Verwendung

```jsx
// app/page.jsx
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import LogoMarquee from '@/components/LogoMarquee';
import WorldReachMap from '@/components/WorldReachMap';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <LogoMarquee />
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mb-8 text-3xl font-semibold md:text-4xl" style={{ color: '#113B24' }}>
              Weltweit für unsere Kunden im Einsatz
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <WorldReachMap />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
```

## 4. Medien (selbst ergänzen)

In `/public` ablegen und Pfade in den Komponenten anpassen:
- `public/videos/hero.mp4` + `public/images/hero-poster.jpg` (Hero)
- `public/images/landverkehr.jpg`, `seefracht.jpg`, `luftfracht.jpg`, `spezial.jpg`, `schwertransport.jpg`, `obc.jpg` (Leistungen)
- `public/logos/partner-1.svg` … (Logo-Band)

Lizenzfreie Quellen: Unsplash, Pexels. Die Original-Medien der Referenz nicht verwenden.

## 5. Karte anpassen

Die belieferten Länder stehen in `WorldReachMap.jsx` als Liste `DELIVERED`
(Schreibweise wie im world-atlas-Datensatz). Neues Zielland = einfach den
Namen ergänzen. Die Tonnage lässt sich per Prop setzen: `<WorldReachMap tonnage="3.100 t" />`.

> Performance-Tipp: Die Karte lädt die Ländergeometrie aktuell von einem CDN.
> Für maximale Stabilität kann Claude Code stattdessen `world-atlas` als
> Paket installieren und die JSON lokal importieren.

## 6. Noch nicht enthalten (auf Wunsch ergänzbar)

Diese Referenz-Bausteine kann Claude Code im gleichen Stil ergänzen:
Sticky-Header mit Dropdown-Menüs, Case-Study-Slider, „Schon Kunde?"-Schnellzugriff
und die abschließende CTA-Sektion.
