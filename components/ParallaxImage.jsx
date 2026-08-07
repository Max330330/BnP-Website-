'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

// Bild mit sanftem Parallax: Der Bildinhalt bewegt sich beim Scrollen langsamer
// als der Vordergrund. Das Bild ist bewusst größer als sein Rahmen (inset -15%),
// damit beim Verschieben keine Kanten sichtbar werden.
// Funktioniert mit next/image (fill) → automatische Optimierung bleibt erhalten.
export default function ParallaxImage({
  src,
  alt,
  sizes,
  className = '',
  imgClassName = '',
  amount = 6,
  priority = false,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-9%]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </motion.div>
    </div>
  );
}
