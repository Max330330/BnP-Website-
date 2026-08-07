# Website-Briefing: Bausch & Partners Logistics GmbH (BNP)

**Zweck:** Vollständige Vorgabe zum Bau der neuen Unternehmenswebsite – nutzbar in **Claude Design** (visueller Entwurf) und **Claude Code** (fertige, veröffentlichte Seite).

**Referenz (nur Vorbild für Aufbau & Stil, NICHT kopieren):** https://www.tranzport.com/

> Aktualisiert auf Basis der hochgeladenen Firmenpräsentation und Lieferländer-Karte. Die Positionierung ist **international/weltweit** (nicht nur regional) – das spiegelt sich jetzt in Leistungen, Reichweite und Karte wider.

---

## 1. Was wir bauen

Eine moderne, mehrseitige Unternehmenswebsite für eine international tätige Spedition/Frachtvermittlung mit Sitz in Frankfurt. Seriös und hochwertig (wie die Referenz), inhaltlich komplett auf BNP zugeschnitten, auf Deutsch.

**Ziel:** Vertrauen aufbauen, das volle Leistungsspektrum zeigen und Interessenten zur **Angebotsanfrage** bringen.

---

## 2. Über das Unternehmen (Fakten für die Texte)

- **Firma:** Bausch & Partners Logistics GmbH (Kurzform/Domain: BNP)
- **Anschrift:** Gutleutstraße 98, 60329 Frankfurt am Main
- **Domain:** bnp-logistics.com
- **E-Mail:** team@bnp-logistics.com
- **Telefon:** +49 69 34878558
- **Modell:** Spedition/Frachtvermittlung ohne eigene Fahrzeuge (asset-light). Für jeden Auftrag wird der passende Partner aus einem geprüften, internationalen Netzwerk ausgewählt.
- **Positionierung:** weltweit tätig, 24/7, persönliche Betreuung mit festem Ansprechpartner.
- **Reichweite:** belieferte Länder seit Gründung (Jan 2026) – siehe interaktive Karte.
- **Bisher transportiert:** ca. 2.802 t (2.802.099,59 kg) seit Januar 2026.

> Interne Strategiethemen (Wachstums-/Exit-Pläne) gehören **nicht** auf die Website.

---

## 3. Technischer Stack (für Claude Code)

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Sprache:** Deutsch (Englisch später ergänzbar – wegen internationaler Ausrichtung sinnvoll)
- **Anforderungen:** responsive (mobil zuerst), schnelle Ladezeiten, saubere SEO (Title, Meta-Description, Open-Graph je Seite).

---

## 4. Design / Look & Feel

Orientierung an der Referenz: aufgeräumt, hochwertig, klare Call-to-Actions, kein überladenes Design.

**Markenfarben (final):**
- Primär (Tannengrün): `#113B24` – Logo, Überschriften, Buttons, Akzentflächen
- Neutral (Grau): `#B4B4B4` – „Logistics GmbH"-Schrift, Sekundärtext, Linien
- Akzent (Gold/Gelb): `#E2C015` – sparsam für Highlights und die Karten-Einfärbung (aus den Firmenmaterialien; nicht im Logo selbst)
- Hintergrund: Weiß / helles Grau

**Logo:** vorhanden als transparentes PNG (`Logo_Transparent-01.png`) und JPG (`Logo-01.jpg`) – dunkelgrünes Rund-Emblem mit stilisierter Straße, Schriftzug „Bausch & Partners" (Serife, Grün) über „Logistics GmbH" (Grau). Empfehlung: das transparente PNG verwenden; für scharfe Skalierung idealerweise zusätzlich eine SVG-Version anlegen.

**Typografie:** klare, moderne, gut lesbare Schrift; Überschriften kräftig (ggf. die Serifen-Note des Logos aufgreifen), Fließtext ruhig.

**Animationen & Interaktion:** Stil der Referenz nachbauen, dezent und hochwertig:
- Sanftes Ein-/Aufblenden beim Scrollen
- Hover-Effekte auf Leistungs-/Branchen-Kacheln
- Endlos-Laufband für Partner-/Zertifikatslogos (falls vorhanden)
- Hero: optional Hintergrundvideo, sonst hochwertiges Standbild
- **Interaktive Weltkarte** der belieferten Länder (siehe Abschnitt 7) inkl. hochzählender Tonnage-/Länderzahl
- Weiche Button-Übergänge

> Sparsam einsetzen: seriös wirken, nicht ablenken, Ladezeit nicht belasten.

---

## 5. Seitenstruktur (Sitemap)

Mehrseitig, angelehnt an die Referenz:

1. **Startseite**
2. **Leistungen** (Übersicht) mit Unterseiten:
   - Landverkehr (Teil- & Komplettladungen, zeitkritische Transporte)
   - **Seefracht** (inkl. Vor- & Nachlauf, Koordination der gesamten Transportkette)
   - **Luftfracht** (zeitkritische und sensible Sendungen)
   - Spezial- & Sondertransporte (Übergrößen, sensible/projektbezogene Güter)
   - Schwer- & Großraumtransporte
   - On Board Courier / Air Charter (persönlich begleitete Eiltransporte)
   - Zollabfertigung (Export in Drittländer)
3. **Branchen**
4. **Weltweite Reichweite** (interaktive Karte) – als eigene Seite oder Abschnitt auf der Startseite
5. **Über uns** (inkl. Ablauf/Prozess)
6. **Kontakt / Angebot anfragen**
7. **Impressum** und **Datenschutzerklärung** (Footer)

Header: Logo links, Menü rechts, auffälliger Button **„Angebot anfragen"**.

---

## 6. Inhalte je Seite (Textentwürfe – anpassbar)

### Startseite

**Hero:**
- Obertitel: *Spedition aus Frankfurt – weltweit im Einsatz*
- Überschrift: **Ihre Fracht. Weltweit zuverlässig organisiert.**
- Untertext: *Bausch & Partners organisiert Ihre Transporte zu Land, zur See und in der Luft – über ein geprüftes internationales Netzwerk, mit persönlicher Betreuung und transparenten Konditionen.*
- Buttons: **Angebot anfragen** · **Kontakt aufnehmen**

**Ihr Mehrwert (aus Präsentation):**
- Analyse bestehender Transportabläufe
- Transparente Frachtraten statt Standardtarife
- Verlässliche Laufzeiten
- Entlastung interner Ressourcen
- Effiziente und nachhaltige Lösungen
- Individuelle Lösungen statt Standardschablonen

**Leistungs-Übersicht:** Kacheln zu Landverkehr, Seefracht, Luftfracht, Spezial-/Sondertransporte, Schwer-/Großraum, On Board Courier, Zollabfertigung.

**Weltweite-Reichweite-Teaser:** interaktive Karte + Kennzahlen (belieferte Länder, transportierte Tonnage).

**Über-uns-Teaser** → Button „Mehr über uns".

**Abschluss-CTA:** **Bereit für Ihren nächsten Transport?** *Fordern Sie unverbindlich ein Angebot an – wir melden uns kurzfristig.*

### Leistungen (Kurztexte je Unterseite)

- **Landverkehr:** Planung, Steuerung und Durchführung nationaler und internationaler Straßentransporte – von Teil- und Komplettladungen bis zu zeitkritischen Sendungen.
- **Seefracht:** Ganzheitliche Abwicklung internationaler Seetransporte inkl. Vor- und Nachlauf sowie koordinierter Abstimmung aller Beteiligten entlang der Transportkette.
- **Luftfracht:** Zuverlässige Durchführung zeitkritischer Luftfrachttransporte für besonders eilige oder sensible Sendungen.
- **Spezial- & Sondertransporte:** Individuelle Lösungen für besondere Anforderungen – z. B. Übergrößen, sensible Güter oder projektbezogene Transporte.
- **Schwer- & Großraumtransporte:** Professionelle Planung und Umsetzung unter Berücksichtigung aller technischen, logistischen und organisatorischen Anforderungen.
- **On Board Courier / Air Charter:** Persönlich begleitete Transporte für höchste Geschwindigkeit und Sicherheit.
- **Zollabfertigung (Export Drittländer):** Erstellung exportrelevanter Zolldokumente, Zollanmeldung/Ausfuhrabwicklung, Prüfung von Ursprungs- und Handelsdokumenten, Berücksichtigung länderspezifischer Vorschriften, Koordination mit Behörden, Partnern und Empfängern.

### Branchen (aus Präsentation)

Messe-/Eventtechnik · Ladenbau · Industriemontage · Anlagentechnik · Bergbau/Mining · Großhandel · Designprodukte · Medizintechnik. (Schwerpunkte: Messe/Event und Ladenbau.)

**Referenz-/Case-Beispiel:** *Mining-Ersatzteillogistik Deutschland–Australien* – maßgeschneiderte See- und Luftfracht, Ansprechpartner vor Ort in Australien, starkes Netzwerk, schnelle Reaktionszeiten und lückenlose Betreuung entlang der Lieferkette. (Starkes Alleinstellungsmerkmal – prominent zeigen.)

### Über uns / So arbeiten wir (aus Präsentation)

Kurzprofil (modern, effizient, nachhaltig; Branchen Pharma/Industrie/Fertigung/Handel) plus Ablaufdarstellung:
- **Auftragsmanagement & Disposition:** Auftragsannahme & Prüfung → Disposition & Kapazitätsplanung → Koordination & Terminüberwachung.
- **Persönliche Betreuung:** fester Ansprechpartner, aktive Statusupdates, Abstimmung aller Beteiligten, individuelle Lösungsfindung.
- **Auftragsabwicklung im Überblick:** Anfrage & Bedarfsanalyse → Angebot & Transportplanung → Auftragserteilung → Buchung der Kapazitäten → Abholung → Transport & Tracking → Ankunft & Entladung → Zustellung beim Kunden.

### Kontakt / Angebot anfragen

Einleitung + Anfrageformular (siehe Abschnitt 8) + Kontaktdaten (Adresse, E-Mail, Telefon aus Abschnitt 2).

---

## 7. Weltweite Reichweite – interaktive Karte

- Weltkarte, belieferte Länder in der Akzentfarbe (Gold) hervorgehoben, übrige Länder neutral grau – Stil wie Referenz.
- Umschaltung **Welt / Europa**, Hover zeigt das Land.
- Kennzahlen daneben: Anzahl belieferter Länder, transportierte Tonnage (≈ 2.802 t seit Jan 2026), „weltweit, 24/7".
- Technisch: D3 + world-atlas (TopoJSON), als React-Komponente in Next.js umsetzbar.
- **Länderliste pflegbar** halten (eine zentrale Datei/Array), damit neue Zielländer leicht ergänzt werden können.
- Eine erste lauffähige Version dieser Karte wurde bereits im Chat erstellt und kann als Komponente exportiert werden.

---

## 8. Funktionen

- **Angebotsanfrage-Formular:** Name, Firma, E-Mail, Telefon, Abhol-Ort/Land, Liefer-Ort/Land, Verkehrsträger (Land/See/Luft), Ladung/Maße/Gewicht, Termin, Nachricht.
- **Pflicht-Häkchen** mit Link zur Datenschutzerklärung (DSGVO).
- Versand z. B. per Formulardienst (Formspree) oder an team@bnp-logistics.com. `[Zieladresse/Workflow bestätigen]`
- Telefonnummer als klickbarer Link.
- Cookie-Hinweis nur bei Tracking/Analytics.

**Bewusst NICHT übernommen** (anders als Referenz): Sendungsverfolgungs-Portal, Online-Zahlung, Login-Bereich.

---

## 9. Rechtliches (Pflicht in Deutschland)

> Kein Rechtsrat – vor Veröffentlichung prüfen lassen oder seriösen Generator nutzen.

**Impressum (§5 DDG):**
- Bausch & Partners Logistics GmbH, Gutleutstraße 98, 60329 Frankfurt am Main
- Geschäftsführer: Maximilian Bausch
- Handelsregister: Amtsgericht Frankfurt am Main, HRB 141460
- USt-IdNr.: DE459498652
- Kontakt: +49 69 34878558, team@bnp-logistics.com

**Datenschutzerklärung (DSGVO):** Kontaktformular, Hosting, ggf. eingebundene Dienste abdecken.
**Cookie-Banner:** nur bei Analytics/Marketing-Cookies.

---

## 10. Nächste Schritte

Erledigt: Markenfarben, Logo, belieferte Länder und Impressum-Angaben liegen vor.

1. Optional: Logo zusätzlich als **SVG** anlegen (für scharfe Skalierung).
2. **Look in Claude Design** entwerfen (dieses Briefing einfügen).
3. Freigabe → **Claude Code** baut die fertige Seite inkl. Weltkarte und veröffentlicht auf Vercel.

> Hinweis: Impressum und Datenschutzerklärung vor dem Livegang rechtlich prüfen lassen.

---

*Briefing v2 – auf Basis Firmenpräsentation und Lieferländer-Karte. Texte sind Entwürfe und frei anpassbar.*
