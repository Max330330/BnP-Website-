'use client';

import { motion } from 'framer-motion';

// Blendet Inhalte beim Scrollen sanft ein (wie auf der Referenzseite).
// Verwendung:  <Reveal><h2>...</h2></Reveal>
//              <Reveal delay={0.1} y={32}>...</Reveal>
//              <Reveal x={-40}>...</Reveal>   // von links einfliegen
export default function Reveal({ children, delay = 0, y = 24, x = 0, className = '', immediate = false }) {
  // immediate = beim Mounten animieren (für Inhalte, die schon beim Laden sichtbar
  // sind, z. B. Seitenköpfe). Sonst beim Hineinscrollen.
  const anim = immediate
    ? { animate: { opacity: 1, y: 0, x: 0 } }
    : { whileInView: { opacity: 1, y: 0, x: 0 }, viewport: { once: true, amount: 0.2 } };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      {...anim}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
