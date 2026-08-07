'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import RevealMask from '@/components/RevealMask';

const GREEN = '#113B24';

// Leistungs-Kacheln im Stil der Referenz: Bild mit Hover-Zoom,
// Beschreibung erscheint beim Überfahren, gestaffelte Scroll-Einblendung.
const T = {
  de: {
    heading: 'Unsere Leistungen',
    services: [
      { n: '01', title: 'Landverkehr', desc: 'Teil- & Komplettladungen, national und international – bis hin zu zeitkritischen Transporten.', img: '/images/landverkehr.jpg', href: '/leistungen/landverkehr' },
      { n: '02', title: 'Seefracht', desc: 'Internationale Seetransporte inkl. Vor- und Nachlauf und Koordination aller Beteiligten.', img: '/images/seefracht.jpg', href: '/leistungen/seefracht' },
      { n: '03', title: 'Luftfracht', desc: 'Zeitkritische und sensible Sendungen mit höchsten Anforderungen an Geschwindigkeit.', img: '/images/luftfracht.jpg', href: '/leistungen/luftfracht' },
      { n: '04', title: 'Gefahrguttransporte', desc: 'Sicherer Transport gefährlicher Güter nach ADR – alle Gefahrgutklassen, vorschriftskonform.', img: '/images/gefahrgut.jpg', href: '/leistungen/gefahrguttransporte' },
      { n: '05', title: 'Expresslogistik', desc: 'Zeitkritische Direktfahrten – Same-Day und Overnight, national und europaweit.', img: '/images/expresslogistik.png', href: '/leistungen/expresslogistik' },
      { n: '06', title: 'On Board Courier / Air Charter', desc: 'Persönlich begleitete Eiltransporte für maximale Geschwindigkeit und Sicherheit.', img: '/images/obc.jpg', href: '/leistungen/on-board-courier' },
    ],
  },
  en: {
    heading: 'Our Services',
    services: [
      { n: '01', title: 'Road Transport', desc: 'Part and full loads, national and international – including time-critical transports.', img: '/images/landverkehr.jpg', href: '/leistungen/landverkehr' },
      { n: '02', title: 'Sea Freight', desc: 'International sea transport including pre- and on-carriage and coordination of all parties.', img: '/images/seefracht.jpg', href: '/leistungen/seefracht' },
      { n: '03', title: 'Air Freight', desc: 'Time-critical and sensitive shipments with the highest demands on speed.', img: '/images/luftfracht.jpg', href: '/leistungen/luftfracht' },
      { n: '04', title: 'Dangerous Goods Transport', desc: 'Safe transport of dangerous goods in accordance with ADR – all classes, fully compliant.', img: '/images/gefahrgut.jpg', href: '/leistungen/gefahrguttransporte' },
      { n: '05', title: 'Express Logistics', desc: 'Time-critical direct runs – same-day and overnight, nationwide and across Europe.', img: '/images/expresslogistik.png', href: '/leistungen/expresslogistik' },
      { n: '06', title: 'On Board Courier / Air Charter', desc: 'Personally accompanied urgent transports for maximum speed and security.', img: '/images/obc.jpg', href: '/leistungen/on-board-courier' },
    ],
  },
};

export default function ServicesSection({ lang = 'de' }) {
  const t = T[lang] || T.de;
  const prefix = lang === 'en' ? '/en' : '';

  return (
    <section id="leistungen" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <RevealMask
          as="h2"
          className="mb-12 font-serif text-3xl font-semibold leading-tight md:text-4xl md:leading-tight"
        >
          <span style={{ color: 'var(--heading)' }}>{t.heading}</span>
        </RevealMask>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((s, i) => (
            <motion.a
              key={s.n}
              href={`${prefix}${s.href}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative block overflow-hidden rounded-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={s.img}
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
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-medium">{s.title}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-300 group-hover:max-h-32 group-hover:opacity-100">
                  {s.desc}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
