'use client';

import { motion } from 'framer-motion';

// Masken-Reveal für Überschriften: Der Text gleitet beim Scrollen hinter einer
// Kante hervor (Clip-Effekt) – wie auf hochwertigen Webflow-Seiten.
// Das eigentliche Tag (h1/h2/…) bleibt für SEO erhalten (Prop `as`).
// Verwendung: <RevealMask as="h2" className="font-serif text-4xl ...">Titel</RevealMask>
const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
};

export default function RevealMask({ children, as = 'h2', className = '', delay = 0, amount = 0.5, immediate = false }) {
  const M = MOTION_TAGS[as] || motion.div;
  // immediate = beim Mounten animieren (für Überschriften, die schon beim Laden
  // sichtbar sind, z. B. im Seitenkopf). Sonst beim Hineinscrollen.
  const anim = immediate
    ? { animate: { y: 0 } }
    : { whileInView: { y: 0 }, viewport: { once: true, amount } };
  return (
    // Die Typografie-Klassen liegen auf dem Wrapper, damit py-[0.2em] mit der
    // ECHTEN Schriftgröße skaliert (sonst rechnet em mit 16px und Unterlängen
    // wie beim „g" werden abgeschnitten). Das innere Tag erbt alle Font-Styles.
    <span className={`block overflow-hidden py-[0.2em] -my-[0.2em] ${className}`}>
      <M
        className="block"
        initial={{ y: '125%' }}
        {...anim}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </M>
    </span>
  );
}
