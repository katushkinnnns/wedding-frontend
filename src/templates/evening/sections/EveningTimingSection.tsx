import { motion } from 'framer-motion';
import type { SiteContent } from '@/lib/schemas';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EveningStar } from '@/templates/evening/components/EveningStar';
import {
  defaultEveningProgram,
  EVE_CONTAINER,
  resolveEveningTimingLabel,
} from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningTimingSectionProps = {
  content: SiteContent;
};

const SceneOrnament = ({ shimmer }: { shimmer: boolean }) => (
  <div className="mx-auto flex w-full max-w-[140px] items-center gap-2.5" aria-hidden>
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e8c9a0]/55" />
    <EveningStar
      className={cn(
        'size-3 text-[#f2e2a8]',
        shimmer ? 'eve-gold-star-spark' : 'drop-shadow-[0_0_6px_rgba(242,226,168,0.45)]'
      )}
    />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e8c9a0]/55" />
  </div>
);

const SceneItem = ({
  time,
  title,
  description,
  index,
  animate,
}: {
  time: string;
  title: string;
  description?: string;
  index: number;
  animate: boolean;
}) => (
  <motion.li
    className="relative mx-auto max-w-[360px] text-center"
    initial={animate ? { opacity: 0, y: 20 } : false}
    whileInView={animate ? { opacity: 1, y: 0 } : undefined}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
  >
    <p className="font-eve-display text-[clamp(2.1rem,9vw,3rem)] font-normal leading-none tracking-tight text-white">
      {time}
    </p>

    <div className="mt-3">
      <SceneOrnament shimmer={animate} />
    </div>

    <p className="mt-3 font-eve-body text-[clamp(1.2rem,4.5vw,1.65rem)] leading-tight text-white/95">
      {title}
    </p>

    {description && (
      <p className="mx-auto mt-2 max-w-[280px] font-eve-body text-sm leading-relaxed text-white/65">
        {description}
      </p>
    )}
  </motion.li>
);

export const EveningTimingSection = ({ content }: EveningTimingSectionProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animate = !prefersReducedMotion;
  const program = content.program.length > 0 ? content.program : defaultEveningProgram();

  return (
    <EveningRedSection tornTop tornBottom="convex">
      <div className={cn(EVE_CONTAINER, 'relative px-5 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20')}>
        <EveningSectionTitle className="mb-10 sm:mb-14">
          {resolveEveningTimingLabel(content.classicLayout.timingLabel)}
        </EveningSectionTitle>

        <ol className="relative z-10 mx-auto space-y-10">
          {program.map((item, index) => (
            <SceneItem
              key={`${item.time}-${item.title}-${index}`}
              time={item.time}
              title={item.title}
              description={item.description}
              index={index}
              animate={animate}
            />
          ))}
        </ol>
      </div>
    </EveningRedSection>
  );
};
