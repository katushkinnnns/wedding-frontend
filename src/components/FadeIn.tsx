import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

export const fadeInTransition = {
  duration: 1.35,
  ease: [0.22, 0.61, 0.36, 1] as const,
};

type FadeInDirection = 'up' | 'right' | 'none';

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  distance?: number;
  direction?: FadeInDirection;
  reveal?: 'inView' | 'mount';
  duration?: number;
};

const getHiddenOffset = (
  direction: FadeInDirection,
  distance: number,
  x?: number,
  y?: number
) => {
  if (direction === 'right') {
    return { x: x ?? distance, y: 0 };
  }
  if (direction === 'none') {
    return { x: 0, y: 0 };
  }
  return { x: 0, y: y ?? distance };
};

export const FadeIn = ({
  children,
  className,
  delay = 0,
  y,
  x,
  distance,
  direction = 'up',
  reveal = 'inView',
  duration,
}: FadeInProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
    rootMargin: '0px 0px -8% 0px',
  });

  const isVisible = reveal === 'mount' || inView;
  const travelDistance = distance ?? (direction === 'right' ? 72 : 56);
  const hiddenOffset = getHiddenOffset(direction, travelDistance, x, y);

  if (prefersReducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...hiddenOffset }}
      animate={
        isVisible
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...hiddenOffset }
      }
      transition={{ ...fadeInTransition, duration: duration ?? fadeInTransition.duration, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};
