'use client';

import { useEffect, useRef, useState } from 'react';
import FreightGlobe from '@/components/FreightGlobe';

/**
 * Lädt den (schweren) 3D-Globus im Browser-Leerlauf NACH dem ersten Paint –
 * nicht erst beim Heranscrollen: three.js-Load, Shader-Kompilierung und der
 * Bau der Länder-Geometrien würden sonst mitten im Scrollvorgang einschlagen
 * und die Seite ruckeln lassen. Der Globus startet pausiert; seine
 * Render-Schleife läuft erst, wenn er wirklich sichtbar wird.
 */
const PLACEHOLDER = {
  de: 'Globus wird geladen …',
  en: 'Loading globe …',
};

export default function DeferredGlobe({ lang = 'de' }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const showNow = () => {
      if (!done) {
        done = true;
        setShow(true);
      }
    };

    // Im Browser-Leerlauf initialisieren (spätestens nach 4 s)
    let idleId = null;
    let timerId = null;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(showNow, { timeout: 4000 });
    } else {
      timerId = setTimeout(showNow, 2500);
    }

    // Fallback: Nutzer scrollt sofort dorthin, bevor der Leerlauf eintritt
    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            showNow();
            io.disconnect();
          }
        },
        { rootMargin: '200px 0px' }
      );
      io.observe(el);
    } else {
      showNow();
    }

    return () => {
      io?.disconnect();
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  return (
    <div ref={ref}>
      {show ? (
        <FreightGlobe lang={lang} />
      ) : (
        <div
          className="mx-auto flex w-full items-center justify-center text-sm"
          style={{ maxWidth: 620, aspectRatio: '1 / 1', color: 'var(--text-soft)' }}
        >
          {PLACEHOLDER[lang] || PLACEHOLDER.de}
        </div>
      )}
    </div>
  );
}
