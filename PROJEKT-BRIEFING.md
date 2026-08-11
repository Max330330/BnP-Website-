# Projekt-Briefing: BNP Logistics Website (Stand: 10.08.2026)

Dieses Dokument fasst den kompletten Projektstand zusammen, damit jeder (Mensch oder KI-Assistent) sofort mitarbeiten kann.

## Unternehmen

**Bausch & Partners Logistics GmbH** („BNP Logistics") – internationale Spedition, Gutleutstraße 98, 60329 Frankfurt am Main. Geschäftsführer: Maximilian Bausch. Tel. +49 69 34878558, team@bnp-logistics.com. Gegründet Anfang 2026. Asset-light-Modell (Partner-Netzwerk statt eigener Flotte – das Wort „asset-light" bewusst NICHT auf der Website verwenden). Leistungen: Landverkehr, Seefracht, Luftfracht, Gefahrgut (ADR, eigener Gefahrgutbeauftragter: Erol Schnarr), Expresslogistik, On Board Courier/Air Charter, Zollabfertigung. Schwerpunkt-Branchen: Messe/Event, Ladenbau, Industriemontage, Mining (Referenzprojekt: Ersatzteillogistik Deutschland→Goldmine Westaustralien, CEO war 3 Jahre FIFO-Mechaniker bei Rio Tinto/BHP). Team: Maximilian Bausch (CEO), Ute Hainbach (Director Key Accounts), Erol Schnarr (BD Manager · Gefahrgutbeauftragter), Marcel Fuchs (Disposition) – je mit Foto, Tel. und Mail auf /ueber-uns. Kennzahl: ≈ 5.986 t transportiert seit Jan 2026. EU-Gemeinschaftslizenz (Reg.-Präsidium Darmstadt, gültig bis 01.06.2036). Mitglied bei DSLV und SLV.

## Website – live unter https://www.bnp-logistics.com

- **Stack:** Next.js 15 (App Router), Tailwind CSS 3, React 19, framer-motion, Lenis Smooth-Scroll, react-globe.gl/three (3D-Globus), d3-geo (2D-Karte). Kein CMS – Inhalte liegen im Code.
- **Zweisprachig:** Deutsch ohne URL-Präfix (Hauptsprache), Englisch unter /en/…. Alle Seiten unter `app/[lang]/` mit T-Dictionaries (de/en) pro Datei. Sprachrouting OHNE Middleware – nur über redirects/rewrites (beforeFiles) in `next.config.mjs` (Middleware crashte auf Vercel, wurde komplett entfernt). Sprachumschalter: Flaggen im Header. hreflang + Canonicals pro Seite explizit gesetzt.
- **Seiten:** Startseite (Hero-Video, Leistungs-Kacheln, Fahrzeuge, Mehrwert, 3D-Globus + 2D-Weltkarte nebeneinander, Branchen, Referenz-Teaser, Über-uns-Teaser, CTA, Verbände) · /leistungen + 7 Detailseiten (Daten zentral in `lib/services.js`, DE oben + en-Block, `locService()`) · /branchen · /ueber-uns (Team) · /karriere (Platzhalter) · /nachhaltigkeit · /kontakt (Formular) · /impressum · /datenschutz · /referenzprojekt (statische HTML in public/, DE + EN-Variante).
- **Design:** Grün #113B24, Gold #E2C015, Grau #B4B4B4. Fonts Manrope (Überschriften) + Inter, lokal gehostet (DSGVO – keine Google-Font-Requests, auch auf den statischen Seiten). Dark Mode per Schalter (Standard ist HELL, folgt nicht dem System). Gold auf hellem Grund als `var(--gold-ink)` #8a7500 (WCAG). Logo im Header: pixelgenaue srcset-Varianten `logo-h48…192.png`, mit sharp/libvips erzeugt (NIE mit ffmpeg ohne Alpha-Premultiply verkleinern – gab schwarze Säume).
- **Formular:** sendet an Formspree (`NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xjgnzndv`, in Vercel als Env-Var). Validierung mit Fehlermeldungen, Honeypot `_gotcha`, Formshield bei Formspree aktiv. Datenschutzerklärung nennt Formspree (US-Auftragsverarbeiter, SCC). KEIN reCAPTCHA aktivieren (DSGVO). Keine Cookies → kein Cookie-Banner nötig.
- **Performance-Regeln:** Globus lädt im Browser-Leerlauf, startet pausiert, Länder als gebackene Textur (kein Polygon-Layer!), pausiert offscreen. KEIN mix-blend-mode/backdrop-blur über Canvas/beim Scrollen. Hero-Video pausiert offscreen, Mobilvariante hero-mobile.mp4.

## Infrastruktur

- **Code:** GitHub `Max330330/BnP-Website-` (privat), Branch main. **Jeder Push deployt automatisch via Vercel** (Projekt „bnpfinal", Team bn-p-logistics).
- **Domain:** bei Wix registriert, DNS-Verwaltung im Wix-Dashboard (Nameserver wixdns.net). A `@`→216.198.79.1, CNAME www→cb50fe1d6a8b7ab2.vercel-dns-017.com. www ist Hauptdomain, Apex leitet 308 auf www.
- ⚠️ **E-Mail läuft über Google Workspace (MX aspmx.l.google.com) – bei DNS-Änderungen NIEMALS MX/TXT anfassen.** Wix-Domain-Abo und ggf. Google-Workspace-Abo bei Wix müssen weiterlaufen; nur das Wix-WEBSITE-Paket kündigen (Stand 10.08.: Kündigung noch offen).
- **Google:** Search Console bestätigt (TXT-Token liegt im DNS), Sitemap eingereicht (34 Seiten erkannt). Unternehmensprofil angelegt und verwaltet → Kasten mit Karte erscheint bei Markensuche. Beschreibung eingepflegt. Alte Wix-URLs (z. B. „Frachtoptimierung") liefern 404 und werden per Search-Console-„Entfernen"-Antrag ausgeräumt. Google-Ads-400-€-Gutschein bewusst NICHT angenommen.

## Lokale Entwicklung (Windows, Projekt in OneDrive!)

Ordner: `C:\Users\maxim\OneDrive\Desktop\website\files`. Dev-Server crasht unter dem Globus → immer Produktionsmodus: **erst** `taskkill /F /IM node.exe /T`, **dann** `npm run build`, dann `npm run start`, prüfen auf http://localhost:3000. Achtung OneDrive: Builds scheitern gelegentlich mit „UNKNOWN write"/EINVAL oder mischen alte Chunks → 20 s warten, ggf. `.next` löschen, neu bauen. Statische Dateien in `public/` brauchen keinen Rebuild.

## Offene Punkte

1. Wix-Website-Abo kündigen (Domain + Workspace behalten!)
2. Impressum/Datenschutz final juristisch prüfen lassen (Entwurfs-Hinweise sind bereits entfernt)
3. Gebrandete 404-Seite rendert nicht (Next zeigt Standard-404; Status-Code korrekt – kosmetisch, bekanntes offenes Ticket)
4. Karriere-Seite ist Platzhalter (Stellenanzeigen später)
5. Google-Bewertungen sammeln; Ads ggf. später bewusst mit Conversion-Tracking
6. Logo als SVG vom Designer besorgen wäre die finale Schärfe-Lösung
