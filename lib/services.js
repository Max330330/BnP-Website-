// Zentrale Datenquelle für alle Leistungen (Übersicht, Unterseiten, Navigation).
// Neue Leistung = einfach hier ergänzen. Die Slugs entsprechen den Routen
// unter /leistungen/<slug> und den Links in der ServicesSection.
// Zweisprachigkeit: Die deutschen Texte liegen auf oberster Ebene, die
// englischen im `en`-Block. `locService(service, lang)` liefert die passende Sicht.
export const SERVICES = [
  {
    slug: 'landverkehr',
    n: '01',
    title: 'Landverkehr',
    navTitle: 'Landverkehr',
    image: '/images/landverkehr.jpg',
    tagline: 'Nationale und internationale Straßentransporte – zuverlässig disponiert.',
    intro:
      'Wir planen, koordinieren und überwachen nationale sowie internationale Straßentransporte – von Teil- und Komplettladungen bis zu zeitkritischen Direktfahrten. Für jede Transportanforderung stellen wir die passende Fahrzeuglösung bereit, vom Sprinter über 7,5-Tonner bis hin zu 12-Tonnern mit Planen- oder Kofferaufbau. Dank unseres geprüften Partnernetzwerks gewährleisten wir eine zuverlässige Abwicklung und volle Transparenz über den gesamten Transportverlauf.',
    points: [
      'Teil- und Komplettladungen (LTL/FTL)',
      'Nationale und internationale Straßentransporte',
      'Zeitkritische Sendungen mit Terminüberwachung',
      'Laufende Sendungsverfolgung und aktive Statusupdates',
    ],
    meta: 'Teil- und Komplettladungen, national und international – bis hin zu zeitkritischen Transporten. Straßentransporte zuverlässig organisiert von Bausch & Partners.',
    en: {
      title: 'Road Transport',
      navTitle: 'Road Transport',
      tagline: 'National and international road transport – reliably dispatched.',
      intro:
        'We plan, coordinate and monitor national and international road transport – from part and full loads to time-critical direct runs. For every transport requirement we provide the right vehicle solution, from vans and 7.5-tonne trucks to 12-tonne vehicles with curtainsider or box bodies. Thanks to our vetted partner network, we ensure reliable execution and full transparency across the entire transport process.',
      points: [
        'Part and full loads (LTL/FTL)',
        'National and international road transport',
        'Time-critical shipments with deadline monitoring',
        'Continuous shipment tracking and proactive status updates',
      ],
      meta: 'Part and full loads, national and international – including time-critical transports. Road transport reliably organised by Bausch & Partners.',
    },
  },
  {
    slug: 'seefracht',
    n: '02',
    title: 'Seefracht',
    navTitle: 'Seefracht',
    image: '/images/seefracht.jpg',
    tagline: 'Internationale Seetransporte inkl. Vor- und Nachlauf.',
    intro:
      'Ganzheitliche Abwicklung internationaler Seetransporte inklusive Vor- und Nachlauf sowie koordinierter Abstimmung aller Beteiligten entlang der Transportkette. Von der Buchung der Kapazitäten bis zur Dokumentation übernehmen wir die gesamte Organisation.',
    points: [
      'FCL- und LCL-Containerverkehre',
      'Organisierter Vor- und Nachlauf',
      'Koordination aller Beteiligten entlang der Transportkette',
      'Dokumentation und Zollabwicklung',
    ],
    meta: 'Internationale Seetransporte inkl. Vor- und Nachlauf und Koordination aller Beteiligten. FCL und LCL über Bausch & Partners.',
    en: {
      title: 'Sea Freight',
      navTitle: 'Sea Freight',
      tagline: 'International sea transport including pre- and on-carriage.',
      intro:
        'End-to-end handling of international sea transport, including pre- and on-carriage and coordinated alignment of all parties along the transport chain. From booking capacity to documentation, we take care of the entire organisation.',
      points: [
        'FCL and LCL container services',
        'Organised pre- and on-carriage',
        'Coordination of all parties along the transport chain',
        'Documentation and customs handling',
      ],
      meta: 'International sea freight including pre- and on-carriage and coordination of all parties. FCL and LCL with Bausch & Partners.',
    },
  },
  {
    slug: 'luftfracht',
    n: '03',
    title: 'Luftfracht',
    navTitle: 'Luftfracht',
    image: '/images/luftfracht.jpg',
    tagline: 'Zeitkritische und sensible Sendungen, weltweit.',
    intro:
      'Durch unsere unmittelbare Nähe zum Frankfurter Flughafen können wir Luftfrachtsendungen schnell und effizient abwickeln. Von der Organisation über die Zollabfertigung bis zur Koordination der Vor- und Nachläufe sorgen wir für reibungslose Prozesse und kurze Reaktionszeiten bei internationalen Transporten.',
    points: [
      'Zeitkritische und eilige Luftfrachtsendungen',
      'Nationale und internationale Luftfrachtlösungen',
      'Direkte Abwicklung über den Frankfurter Flughafen',
      'Express- und Standardtransporte weltweit',
      'Persönliche Betreuung und transparente Kommunikation',
    ],
    meta: 'Zeitkritische und sensible Luftfracht mit höchsten Anforderungen an Geschwindigkeit. Weltweite Anbindung über Bausch & Partners.',
    en: {
      title: 'Air Freight',
      navTitle: 'Air Freight',
      tagline: 'Time-critical and sensitive shipments, worldwide.',
      intro:
        'Thanks to our location in the immediate vicinity of Frankfurt Airport, we handle air freight shipments quickly and efficiently. From organisation and customs clearance to coordinating pre- and on-carriage, we ensure smooth processes and short response times for international transports.',
      points: [
        'Time-critical and urgent air freight shipments',
        'National and international air freight solutions',
        'Direct handling via Frankfurt Airport',
        'Express and standard transports worldwide',
        'Personal support and transparent communication',
      ],
      meta: 'Time-critical and sensitive air freight with the highest demands on speed. Worldwide connections via Bausch & Partners.',
    },
  },
  {
    slug: 'gefahrguttransporte',
    n: '04',
    title: 'Gefahrguttransporte',
    navTitle: 'Gefahrguttransporte',
    image: '/images/gefahrgut.jpg',
    tagline: 'ADR-pflichtige Sendungen, geprüft bevor sie rollen.',
    intro:
      'Gefährliche Güter verzeihen keine Improvisation. Wir organisieren ADR-pflichtige Transporte in ganz Europa — von entzündbaren Flüssigkeiten über Druckgase und ätzende Stoffe bis zu Lithium-Ionen-Akkus. Jede Anfrage wird vorab geprüft, jeder Auftrag ausschließlich an Frachtführer vergeben, deren ADR-Zulassung und Fahrerqualifikation wir kennen.',
    points: [
      'Prüfung Ihrer Sendung vor dem Angebot',
      'Frachtführer mit ADR-Zulassung',
      'Beförderungspapiere und schriftliche Weisungen',
      'Routing mit Blick auf Beschränkungen',
      'Gefahrgutbeauftragter im eigenen Haus — mit IHK-Schulungsnachweis nach GbV und ADR 1.8.3, Verkehrsträger Straße.',
    ],
    meta: 'ADR-pflichtige Gefahrguttransporte in ganz Europa – geprüfte Frachtführer, Beförderungspapiere, schriftliche Weisungen und Gefahrgutbeauftragter im eigenen Haus.',
    en: {
      title: 'Dangerous Goods Transport',
      navTitle: 'Dangerous Goods',
      tagline: 'ADR shipments, checked before they roll.',
      intro:
        'Dangerous goods leave no room for improvisation. We organise ADR transports across Europe — from flammable liquids and pressurised gases to corrosive substances and lithium-ion batteries. Every enquiry is assessed in advance, and every order is placed exclusively with carriers whose ADR certification and driver qualifications we know.',
      points: [
        'Assessment of your shipment before quotation',
        'Carriers with ADR certification',
        'Transport documents and written instructions',
        'Routing with restrictions in mind',
        'In-house dangerous goods safety adviser — IHK-certified in accordance with GbV and ADR 1.8.3, road transport.',
      ],
      meta: 'ADR dangerous goods transport across Europe – vetted carriers, transport documents, written instructions and an in-house dangerous goods safety adviser.',
    },
  },
  {
    slug: 'expresslogistik',
    n: '05',
    title: 'Expresslogistik',
    navTitle: 'Expresslogistik',
    image: '/images/expresslogistik.png',
    tagline: 'Zeitkritische Direktfahrten – schnell, wenn es drauf ankommt.',
    intro:
      'Wenn jede Stunde zählt: Wir wickeln zeitkritische Transporte mit priorisierter Bearbeitung und kurzen Vorlaufzeiten ab – als Direktfahrt ohne Umladung, am selben Tag (Same Day) oder über Nacht (Overnight). Ideal für eilige Ersatzteile, die Produktionsversorgung oder Messematerial, national und europaweit.',
    points: [
      'Direktfahrten ohne Umladung',
      'Same-Day- und Overnight-Zustellung',
      'Zeitkritische Sendungen: Ersatzteile, Produktion, Messe',
      'Vom Transporter bis zum Sattelzug',
      'Kurze Vorlaufzeiten – national und europaweit',
    ],
    meta: 'Zeitkritische Expresslogistik: Direktfahrten, Same-Day und Overnight für eilige Sendungen – national und europaweit. Express-Spedition von Bausch & Partners.',
    en: {
      title: 'Express Logistics',
      navTitle: 'Express Logistics',
      tagline: 'Time-critical direct runs – fast when it matters.',
      intro:
        'When every hour counts: we handle time-critical transports with prioritised processing and short lead times – as direct runs without transshipment, same day or overnight. Ideal for urgent spare parts, production supply or trade fair material, nationwide and across Europe.',
      points: [
        'Direct runs without transshipment',
        'Same-day and overnight delivery',
        'Time-critical shipments: spare parts, production, trade fairs',
        'From van to full truck',
        'Short lead times – nationwide and across Europe',
      ],
      meta: 'Time-critical express logistics: direct runs, same-day and overnight for urgent shipments – nationwide and across Europe. Express forwarding by Bausch & Partners.',
    },
  },
  {
    slug: 'on-board-courier',
    n: '06',
    title: 'On Board Courier / Air Charter',
    navTitle: 'On Board Courier / Air Charter',
    image: '/images/obc.jpg',
    tagline: 'Persönlich begleitete Eiltransporte für höchste Geschwindigkeit.',
    intro:
      'Persönlich begleitete Transporte für höchste Geschwindigkeit und Sicherheit. Bei besonders kritischen Sendungen bringt ein Kurier Ihre Fracht persönlich ans Ziel – auf Wunsch ergänzt um maßgeschneiderte Air-Charter-Lösungen.',
    points: [
      'Persönlich begleitete Eiltransporte (OBC)',
      'Air-Charter-Lösungen',
      'Schnellstmögliche Zustellung weltweit',
      'Lückenlose Betreuung und Sicherheit',
      '24/7 Support und Erreichbarkeit',
    ],
    meta: 'Persönlich begleitete Eiltransporte und Air Charter für maximale Geschwindigkeit und Sicherheit. On Board Courier von Bausch & Partners.',
    en: {
      title: 'On Board Courier / Air Charter',
      navTitle: 'On Board Courier / Air Charter',
      tagline: 'Personally accompanied urgent transports for maximum speed.',
      intro:
        'Personally accompanied transports for maximum speed and security. For particularly critical shipments, a courier delivers your freight in person – complemented by tailor-made air charter solutions on request.',
      points: [
        'Personally accompanied urgent transports (OBC)',
        'Air charter solutions',
        'Fastest possible delivery worldwide',
        'Seamless support and security',
        '24/7 support and availability',
      ],
      meta: 'Personally accompanied urgent transports and air charter for maximum speed and security. On board courier by Bausch & Partners.',
    },
  },
  {
    slug: 'zollabfertigung',
    n: '07',
    title: 'Zollabfertigung',
    navTitle: 'Zollabfertigung',
    image: '/images/zoll.jpg',
    tagline: 'Export in Drittländer – Dokumente und Abwicklung aus einer Hand.',
    intro:
      'Wir übernehmen die Zollabfertigung für den Export in Drittländer: von der Erstellung exportrelevanter Zolldokumente über die Zollanmeldung und Ausfuhrabwicklung bis zur Prüfung von Ursprungs- und Handelsdokumenten – unter Berücksichtigung länderspezifischer Vorschriften.',
    points: [
      'Erstellung exportrelevanter Zolldokumente',
      'Zollanmeldung und Ausfuhrabwicklung',
      'Prüfung von Ursprungs- und Handelsdokumenten',
      'Berücksichtigung länderspezifischer Vorschriften',
      'Koordination mit Behörden, Partnern und Empfängern',
    ],
    meta: 'Zollabfertigung für den Export in Drittländer: Dokumente, Zollanmeldung und Ausfuhrabwicklung von Bausch & Partners.',
    en: {
      title: 'Customs Clearance',
      navTitle: 'Customs Clearance',
      tagline: 'Exports to non-EU countries – documents and handling from a single source.',
      intro:
        'We handle customs clearance for exports to non-EU countries: from preparing export-related customs documents and filing customs declarations to export processing and verifying certificates of origin and commercial documents – always in line with country-specific regulations.',
      points: [
        'Preparation of export-related customs documents',
        'Customs declaration and export processing',
        'Verification of origin and commercial documents',
        'Compliance with country-specific regulations',
        'Coordination with authorities, partners and consignees',
      ],
      meta: 'Customs clearance for exports to non-EU countries: documents, customs declarations and export processing by Bausch & Partners.',
    },
  },
];

export function getService(slug) {
  return SERVICES.find((s) => s.slug === slug);
}

// Liefert die sprachspezifische Sicht auf eine Leistung (englische Felder
// überlagern die deutschen; slug/n/image bleiben identisch).
export function locService(service, lang) {
  if (!service) return service;
  return lang === 'en' ? { ...service, ...service.en } : service;
}
