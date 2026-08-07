import Reveal from '@/components/Reveal';
import RevealMask from '@/components/RevealMask';

// Einheitlicher Seitenkopf (grünes Band) für alle Unterseiten.
const GREEN = '#113B24';
const GOLD = '#E2C015';

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section style={{ background: GREEN }} className="px-6 pb-16 pt-16 md:px-12 md:pb-20 md:pt-24">
      <div className="mx-auto max-w-6xl">
        {eyebrow ? (
          <Reveal immediate>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
              {eyebrow}
            </p>
          </Reveal>
        ) : null}
        <RevealMask
          as="h1"
          immediate
          delay={0.05}
          className="max-w-4xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl md:leading-tight"
        >
          {title}
        </RevealMask>
        {subtitle ? (
          <Reveal immediate delay={0.15}>
            <p className="mt-5 max-w-2xl text-lg text-white/80">{subtitle}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
