'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GREEN = '#113B24';
const GOLD = '#E2C015';

// Hero im Stil der Referenz: parallaxer Hintergrund mit langsamem Ken-Burns-Zoom,
// dunkler Grün-Verlauf, gestaffelt einblendender Text und zwei CTAs.
// Ohne Video wird das Poster-Standbild verwendet; ein Hintergrundvideo lässt sich
// jederzeit über die Prop `videoSrc` nachrüsten.
const T = {
  de: {
    title: 'Weltweite Logistik. Persönlich betreut.',
    subtitle:
      'Ob Luftfracht, Seefracht oder Straßentransport – wir koordinieren Ihre Transporte weltweit mit höchster Sorgfalt und einem starken internationalen Netzwerk. Ein persönlicher Ansprechpartner begleitet Ihre Sendung von der Planung bis zur Auslieferung.',
    primaryCta: 'Angebot anfragen',
    secondaryCta: 'Kontakt aufnehmen',
  },
  en: {
    title: 'Worldwide logistics. Personally managed.',
    subtitle:
      'Whether air freight, sea freight or road transport – we coordinate your shipments worldwide with the utmost care and a strong international network. A personal contact accompanies your shipment from planning to delivery.',
    primaryCta: 'Request a quote',
    secondaryCta: 'Get in touch',
  },
};

export default function Hero({
  lang = 'de',
  videoSrc = '/videos/hero.mp4',
  videoSrcMobile = '/videos/hero-mobile.mp4',
  poster = '/videos/hero-poster.jpg',
}) {
  const t = T[lang] || T.de;
  const prefix = lang === 'en' ? '/en' : '';
  const title = t.title;
  const subtitle = t.subtitle;
  const primaryHref = `${prefix}/kontakt`;
  const secondaryHref = `${prefix}/kontakt`;
  const ref = useRef(null);
  const videoRef = useRef(null);
  // Videoquelle erst im Browser wählen: Mobilgeräte bekommen die kleinere
  // 720p-Variante (~3 MB statt ~6 MB), bis dahin zeigt das Poster-Standbild.
  const [src, setSrc] = useState(null);
  useEffect(() => {
    if (!videoSrc) return;
    const mobile = window.matchMedia('(max-width: 768px)').matches;
    setSrc(mobile && videoSrcMobile ? videoSrcMobile : videoSrc);
  }, [videoSrc, videoSrcMobile]);

  // Video pausieren, sobald der Hero aus dem Sichtfeld gescrollt ist –
  // sonst decodiert es dauerhaft weiter und konkurriert mit dem Globus um GPU.
  useEffect(() => {
    const section = ref.current;
    const video = videoRef.current;
    if (!section || !video || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [src]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  // Hintergrund läuft langsamer (Parallax)
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  // Inhalt bewegt sich leicht mit und blendet aus
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[90vh] min-h-[560px] w-full overflow-hidden"
      style={{ background: GREEN }}
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        {src ? (
          <video
            key={src}
            ref={videoRef}
            className="absolute left-0 top-1/2 h-[120%] w-full -translate-y-1/2 object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : (
          <div
            className="absolute inset-[-10%] bg-cover bg-center"
            style={{
              backgroundImage: `url(${poster})`,
              animation: 'bnp-kenburns 22s ease-in-out infinite alternate',
            }}
          />
        )}
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(17,59,36,0.55) 0%, rgba(17,59,36,0.82) 100%)',
        }}
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-12"
      >
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-5 max-w-4xl font-serif text-4xl font-semibold leading-tight text-white md:text-6xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-8 max-w-2xl text-lg text-white/85"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href={primaryHref}
            className="rounded-md px-6 py-3 font-medium transition-transform hover:-translate-y-0.5"
            style={{ background: GOLD, color: GREEN }}
          >
            {t.primaryCta}
          </a>
          <a
            href={secondaryHref}
            className="rounded-md border border-white/70 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
          >
            {t.secondaryCta}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
