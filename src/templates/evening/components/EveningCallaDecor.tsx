import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

type EveningCallaDecorProps = {
  src: string;
  side: 'left' | 'right';
  /** crimson — бордовые под фон; natural — белые, приглушённые */
  tone?: 'crimson' | 'natural';
  className?: string;
};

/**
 * Каллы на стыке секций.
 * Intersection смотрит на неподвижный якорь (иначе при x±120% whileInView
 * никогда не срабатывает — элемент всегда вне viewport).
 */
export const EveningCallaDecor = ({
  src,
  side,
  tone = 'crimson',
  className,
}: EveningCallaDecorProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const anchorRef = useRef<HTMLDivElement>(null);
  const inView = useInView(anchorRef, {
    once: true,
    amount: 0.2,
    margin: '0px 0px -8% 0px',
  });
  const animate = !prefersReducedMotion;
  const show = !animate || inView;
  const offscreenX = side === 'left' ? '-110%' : '110%';

  return (
    <div
      ref={anchorRef}
      aria-hidden
      className={cn(
        'pointer-events-none absolute bottom-0 z-40 w-[min(48%,180px)] sm:w-[270px]',
        side === 'left' ? 'left-0' : 'right-0',
        className,
      )}
    >
      <motion.img
        src={src}
        alt=""
        draggable={false}
        initial={false}
        animate={{
          x: show ? 0 : offscreenX,
          y: '58%',
        }}
        transition={
          animate
            ? { type: 'tween', duration: 1.85, ease: [0.22, 0.61, 0.36, 1] }
            : { duration: 0 }
        }
        className={cn(
          'h-auto w-full object-contain',
          tone === 'crimson'
            ? 'opacity-95 drop-shadow-[0_10px_22px_rgba(0,0,0,0.4)]'
            : 'opacity-[0.96] drop-shadow-[0_10px_22px_rgba(0,0,0,0.4)]',
        )}
      />
    </div>
  );
};
