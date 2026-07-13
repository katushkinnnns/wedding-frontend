import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useWedding1SectionVisible } from '@/templates/wedding1/components/Wedding1RevealBlock';
import { cn } from '@/lib/utils';

type Wedding1StaggerInProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
};

export const Wedding1StaggerIn = ({
  children,
  delay = 0,
  duration = 0.55,
  className,
}: Wedding1StaggerInProps) => {
  const isVisible = useWedding1SectionVisible();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration, delay, ease: [0.22, 0.61, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};
