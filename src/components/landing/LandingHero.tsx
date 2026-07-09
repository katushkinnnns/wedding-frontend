import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn, fadeInTransition } from '@/components/FadeIn';
import { SITE_TAGLINE } from '@/config/site';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const MARQUEE_REPEAT = 6;

const MarqueeTrack = ({ hidden = false }: { hidden?: boolean }) => (
  <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
    {Array.from({ length: MARQUEE_REPEAT }, (_, index) => (
      <span
        key={index}
        className="inline-flex items-center gap-4 whitespace-nowrap font-accent text-base font-medium uppercase tracking-[0.25em] text-brown/75 md:text-lg"
      >
        <span>{SITE_TAGLINE}</span>
        <span className="tracking-normal text-brown/60" aria-hidden>
          •
        </span>
      </span>
    ))}
  </div>
);

const heroWords = [
  { id: 'invite', text: 'Invite', className: 'not-italic' },
  { id: 'tale', text: 'Tale', className: 'italic' },
  { id: 'design', text: 'design', className: 'not-italic lowercase' },
] as const;

export const LandingHero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const taleOpacity = useTransform(scrollYProgress, [0.15, 0.4, 1], [0, 1, 1]);
  const taleY = useTransform(scrollYProgress, [0.15, 0.4, 1], [48, 0, 0]);

  const designOpacity = useTransform(scrollYProgress, [0.45, 0.7, 1], [0, 1, 1]);
  const designY = useTransform(scrollYProgress, [0.45, 0.7, 1], [48, 0, 0]);

  const wordMotion = {
    tale: { opacity: taleOpacity, y: taleY },
    design: { opacity: designOpacity, y: designY },
  };

  return (
    <>
      <section
        ref={containerRef}
        className="relative bg-buttermilk"
        style={{ height: prefersReducedMotion ? 'auto' : '280vh' }}
        aria-label="Invite Tale design"
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col overflow-hidden">
          <div className="absolute top-16 right-0 h-72 w-72 rounded-full bg-beige/80 blur-3xl pointer-events-none" />
          <div className="absolute bottom-32 left-0 h-56 w-56 rounded-full bg-cosmos/5 blur-3xl pointer-events-none" />

          <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-6">
            {prefersReducedMotion ? (
              <h1 className="font-heading font-medium leading-[0.9] tracking-tight text-brown text-center">
                {heroWords.map((word) => (
                  <span
                    key={word.id}
                    className={`block text-[clamp(3.5rem,12vw,9rem)] ${word.className}`}
                  >
                    {word.text}
                  </span>
                ))}
              </h1>
            ) : (
              <h1 className="font-heading font-medium leading-[0.9] tracking-tight text-brown text-center">
                <motion.span
                  className="block text-[clamp(3.5rem,12vw,9rem)] not-italic"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...fadeInTransition, duration: 0.9 }}
                >
                  Invite
                </motion.span>
                <motion.span
                  className="block text-[clamp(3.5rem,12vw,9rem)] italic"
                  style={wordMotion.tale}
                >
                  Tale
                </motion.span>
                <motion.span
                  className="block text-[clamp(3.5rem,12vw,9rem)] not-italic lowercase"
                  style={wordMotion.design}
                >
                  design
                </motion.span>
              </h1>
            )}
          </div>
        </div>
      </section>

      <FadeIn y={20}>
        <section className="relative overflow-hidden bg-buttermilk px-6 pb-12 md:pb-16">
          <div
            className="relative border-y border-cosmos/10 bg-beige py-4 overflow-hidden"
            aria-hidden
          >
            <div className="flex w-max animate-marquee">
              <MarqueeTrack />
              <MarqueeTrack hidden />
            </div>
          </div>
        </section>
      </FadeIn>
    </>
  );
};
