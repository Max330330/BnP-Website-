'use client';

import { MotionConfig } from 'framer-motion';

// Respektiert die Systemeinstellung „Bewegung reduzieren“:
// alle framer-motion-Animationen (Reveal, Parallax, …) werden dann übersprungen.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
