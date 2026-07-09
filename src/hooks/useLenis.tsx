import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

const SCROLL_DURATION = 1.35;
const DEFAULT_OFFSET = -88;

type LenisContextValue = {
  scrollTo: (target: HTMLElement, offset?: number) => void;
};

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
});

export const useLenisScroll = () => useContext(LenisContext);

type LenisProviderProps = {
  children: ReactNode;
  enabled?: boolean;
};

export const LenisProvider = ({ children, enabled = true }: LenisProviderProps) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) {
      setLenis(null);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const instance = new Lenis({ duration: SCROLL_DURATION, smoothWheel: true });
    setLenis(instance);

    let rafId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      setLenis(null);
    };
  }, [enabled]);

  const scrollTo = useCallback(
    (target: HTMLElement, offset = DEFAULT_OFFSET) => {
      if (lenis) {
        lenis.scrollTo(target, { offset, duration: SCROLL_DURATION });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    [lenis]
  );

  return <LenisContext.Provider value={{ scrollTo }}>{children}</LenisContext.Provider>;
};

export const useLenis = (enabled = true) => {
  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
    };
  }, [enabled]);
};
