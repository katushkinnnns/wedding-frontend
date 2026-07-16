import { createContext, useContext, type ReactNode } from 'react';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const EveningSectionVisibleContext = createContext(false);

export const useEveningSectionVisible = () => useContext(EveningSectionVisibleContext);

type EveningRevealBlockProps = {
  children: ReactNode;
};

/** Лёгкое появление без framer-motion — меньше работы на скролле */
export const EveningRevealBlock = ({ children }: EveningRevealBlockProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.06,
    rootMargin: '0px 0px -6% 0px',
  });

  if (prefersReducedMotion) {
    return (
      <div ref={ref}>
        <EveningSectionVisibleContext.Provider value={true}>
          {children}
        </EveningSectionVisibleContext.Provider>
      </div>
    );
  }

  return (
    <EveningSectionVisibleContext.Provider value={inView}>
      <div
        ref={ref}
        className={cn(
          'transition-opacity duration-500 ease-out',
          inView ? 'opacity-100' : 'opacity-0',
        )}
      >
        {children}
      </div>
    </EveningSectionVisibleContext.Provider>
  );
};
