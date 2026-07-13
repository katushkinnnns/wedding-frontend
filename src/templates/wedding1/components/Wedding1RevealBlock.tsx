import { createContext, useContext, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const Wedding1SectionVisibleContext = createContext(false);

export const useWedding1SectionVisible = () => useContext(Wedding1SectionVisibleContext);

type Wedding1RevealBlockProps = {
  children: ReactNode;
};

export const Wedding1RevealBlock = ({ children }: Wedding1RevealBlockProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.06,
    rootMargin: '0px 0px -6% 0px',
  });

  if (prefersReducedMotion) {
    return (
      <div ref={ref}>
        <Wedding1SectionVisibleContext.Provider value={true}>
          {children}
        </Wedding1SectionVisibleContext.Provider>
      </div>
    );
  }

  return (
    <Wedding1SectionVisibleContext.Provider value={inView}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </Wedding1SectionVisibleContext.Provider>
  );
};
