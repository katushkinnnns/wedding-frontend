import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView } from 'react-intersection-observer';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { getPolaroidImages } from '@/lib/siteContent';
import { W1_ASSETS } from '@/templates/wedding1/assets';
import { W1_CONTAINER, getWedding1CoupleInitialsLabel } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const CAROUSEL_INTERVAL_MS = 3000;
const CAROUSEL_CROSSFADE_MS = 450;
const CAROUSEL_LOOP_CROSSFADE_MS = 750;
const CAROUSEL_EASING = 'cubic-bezier(0.45, 0, 0.55, 1)';
const PHOTO_VIEWPORT_CLASS = 'h-[min(76vw,300px)] w-full shrink-0';
const POLAROID_MAX_WIDTH_CLASS = 'max-w-[300px]';
const FRAME_VISIBILITY_RATIO = 0.15;

type Wedding1PhotoSectionProps = {
  content: SiteContent;
  isEngaged: boolean;
};

type Wedding1PolaroidFrameProps = {
  children: ReactNode;
  showFrame: boolean;
  coupleNames: string;
  isVisible: boolean;
  frameRef: (node: Element | null) => void;
};

const Wedding1PolaroidFrame = ({
  children,
  showFrame,
  coupleNames,
  isVisible,
  frameRef,
}: Wedding1PolaroidFrameProps) => {
  const initialsLabel = getWedding1CoupleInitialsLabel(coupleNames);

  if (!showFrame) {
    return (
      <div ref={frameRef} className="relative w-full min-w-0">
        <div className={cn('relative rounded-sm bg-white/80', PHOTO_VIEWPORT_CLASS)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={frameRef}
      className={cn(
        'relative w-full min-w-0 bg-white',
        'shadow-[0_22px_48px_rgba(30,45,70,0.14),0_8px_20px_rgba(30,45,70,0.08)]'
      )}
    >
      <div className="px-3 pb-[5.75rem] pt-3">
        <div className={cn('relative overflow-hidden bg-white', PHOTO_VIEWPORT_CLASS)}>
          {children}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-[5.75rem] items-center justify-center bg-white px-10 pb-3 pt-2">
        <span className="font-invite-script text-[clamp(1.75rem,5vw,2.2rem)] leading-none text-w1-accent/90">
          {initialsLabel}
        </span>
      </div>

      {isVisible && (
        <img
          src={W1_ASSETS.polaroidHearts}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute bottom-2 right-2 z-10 h-[58px] w-auto object-contain sm:h-[66px]"
        />
      )}
    </div>
  );
};

type Wedding1PolaroidSlideProps = {
  imageUrl: string;
  alt: string;
  isActive: boolean;
  isLeaving: boolean;
  transitionMs: number;
  onLoaded?: (imageUrl: string) => void;
};

const Wedding1PolaroidSlide = ({
  imageUrl,
  alt,
  isActive,
  isLeaving,
  transitionMs,
  onLoaded,
}: Wedding1PolaroidSlideProps) => {
  const resolvedUrl = resolveMediaUrl(imageUrl);

  if (!resolvedUrl) {
    return null;
  }

  const isVisible = isActive || isLeaving;

  return (
    <div
      className={cn(
        'absolute inset-0 transition-opacity',
        isActive ? 'z-20 opacity-100' : isLeaving ? 'z-10 opacity-0' : 'z-0 opacity-0'
      )}
      style={{
        transitionDuration: `${transitionMs}ms`,
        transitionTimingFunction: CAROUSEL_EASING,
      }}
      aria-hidden={!isActive}
    >
      <img
        src={resolvedUrl}
        alt={alt}
        loading="eager"
        decoding="async"
        onLoad={() => onLoaded?.(imageUrl)}
        className={cn(
          'h-full w-full object-contain object-center',
          !isVisible && 'pointer-events-none'
        )}
      />
    </div>
  );
};

const Wedding1PhotoPlaceholder = () => (
  <div className="h-full w-full animate-pulse bg-white" aria-hidden />
);

const usePolaroidFrameVisibility = (isEngaged: boolean) => {
  const frameNodeRef = useRef<HTMLElement | null>(null);
  const [isFrameVisible, setIsFrameVisible] = useState(false);

  const measureVisibility = useCallback(() => {
    const node = frameNodeRef.current;
    if (!node) return false;

    const rect = node.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.height <= 0) return false;

    const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
    const ratio = visibleHeight / rect.height;

    return ratio >= FRAME_VISIBILITY_RATIO;
  }, []);

  const updateVisibility = useCallback(() => {
    setIsFrameVisible(measureVisibility());
  }, [measureVisibility]);

  const { ref: intersectionRef, inView } = useInView({
    threshold: 0.15,
    triggerOnce: false,
    rootMargin: '0px',
  });

  const setFrameRef = useCallback(
    (node: Element | null) => {
      frameNodeRef.current = node as HTMLElement | null;
      intersectionRef(node);
      if (node) {
        setIsFrameVisible(measureVisibility());
      }
    },
    [intersectionRef, measureVisibility]
  );

  useEffect(() => {
    if (!isEngaged) {
      setIsFrameVisible(false);
      return;
    }

    if (inView) {
      setIsFrameVisible(true);
      return;
    }

    updateVisibility();

    const rafId = requestAnimationFrame(updateVisibility);
    const timers = [120, 400, 700].map((delay) => window.setTimeout(updateVisibility, delay));

    const handleViewportChange = () => updateVisibility();
    window.addEventListener('scroll', handleViewportChange, { passive: true });
    window.addEventListener('resize', handleViewportChange, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, [isEngaged, inView, updateVisibility]);

  return {
    frameRef: setFrameRef,
    isFrameVisible: isEngaged && isFrameVisible,
  };
};

const Wedding1PhotoCarousel = ({
  images,
  coupleNames,
  showFrame,
  isEngaged,
}: {
  images: string[];
  coupleNames: string;
  showFrame: boolean;
  isEngaged: boolean;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [transitionMs, setTransitionMs] = useState(CAROUSEL_CROSSFADE_MS);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(() => new Set());
  const loadedImagesRef = useRef(loadedImages);
  const activeIndexRef = useRef(0);
  const { frameRef, isFrameVisible } = usePolaroidFrameVisibility(isEngaged);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    loadedImagesRef.current = loadedImages;
  }, [loadedImages]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const transitionToIndex = useCallback(
    (nextIndex: number) => {
      const currentIndex = activeIndexRef.current;
      if (nextIndex === currentIndex) return;

      const isLoopWrap = nextIndex === 0 && currentIndex === images.length - 1;
      setTransitionMs(isLoopWrap ? CAROUSEL_LOOP_CROSSFADE_MS : CAROUSEL_CROSSFADE_MS);
      setLeavingIndex(currentIndex);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    },
    [images.length]
  );

  useEffect(() => {
    if (leavingIndex === null) return;

    const timer = window.setTimeout(() => {
      setLeavingIndex(null);
    }, transitionMs);

    return () => window.clearTimeout(timer);
  }, [leavingIndex, activeIndex, transitionMs]);

  const handleImageLoaded = useCallback((imageUrl: string) => {
    setLoadedImages((prev) => {
      if (prev.has(imageUrl)) return prev;
      const next = new Set(prev);
      next.add(imageUrl);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isFrameVisible) return;

    images.forEach((imageUrl) => {
      const resolvedUrl = resolveMediaUrl(imageUrl);
      if (!resolvedUrl) return;

      const preload = new Image();
      preload.onload = () => handleImageLoaded(imageUrl);
      preload.src = resolvedUrl;
    });
  }, [handleImageLoaded, images, isFrameVisible]);

  useEffect(() => {
    if (!isFrameVisible || images.length <= 1 || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      const currentIndex = activeIndexRef.current;
      const nextIndex = (currentIndex + 1) % images.length;
      const nextImage = images[nextIndex];
      if (!nextImage) return;
      if (!loadedImagesRef.current.has(nextImage)) return;
      transitionToIndex(nextIndex);
    }, CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isFrameVisible, images, prefersReducedMotion, transitionToIndex]);

  useEffect(() => {
    if (!isFrameVisible || images.length <= 1) return;

    const nextIndex = (activeIndex + 1) % images.length;
    const nextImage = images[nextIndex];
    const nextUrl = resolveMediaUrl(nextImage);
    if (!nextUrl || loadedImages.has(nextImage)) return;

    const preload = new Image();
    preload.onload = () => handleImageLoaded(nextImage);
    preload.src = nextUrl;

    return () => {
      preload.onload = null;
    };
  }, [activeIndex, handleImageLoaded, images, isFrameVisible, loadedImages]);

  const renderPhotoContent = () => {
    if (!isFrameVisible) {
      return <Wedding1PhotoPlaceholder />;
    }

    if (images.length === 0) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-white font-w1-body text-black/40">
          Фото пары
        </div>
      );
    }

    if (images.length === 1) {
      return (
        <Wedding1PolaroidSlide
          imageUrl={images[0]}
          alt={`${coupleNames} — фото 1`}
          isActive
          isLeaving={false}
          transitionMs={CAROUSEL_CROSSFADE_MS}
          onLoaded={handleImageLoaded}
        />
      );
    }

    return (
      <>
        {!loadedImages.has(images[activeIndex]) && (
          <div className="absolute inset-0 z-0 animate-pulse bg-white" aria-hidden />
        )}
        {images.map((imageUrl, index) => (
          <Wedding1PolaroidSlide
            key={imageUrl}
            imageUrl={imageUrl}
            alt={`${coupleNames} — фото ${index + 1}`}
            isActive={index === activeIndex}
            isLeaving={index === leavingIndex}
            transitionMs={transitionMs}
            onLoaded={handleImageLoaded}
          />
        ))}
      </>
    );
  };

  return (
    <div className={cn('relative mx-auto w-full', POLAROID_MAX_WIDTH_CLASS)}>
      <Wedding1PolaroidFrame
        showFrame={showFrame}
        coupleNames={coupleNames}
        isVisible={isFrameVisible}
        frameRef={frameRef}
      >
        <div className="relative h-full w-full overflow-hidden">
          {renderPhotoContent()}
        </div>
      </Wedding1PolaroidFrame>

      {images.length > 1 && (
        <div
          className="mt-5 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Навигация по фото пары"
        >
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Показать фото ${index + 1}`}
              onClick={() => transitionToIndex(index)}
              className={cn(
                'rounded-full border border-white/95 bg-white shadow-[0_2px_8px_rgba(110,146,202,0.28)] transition-all duration-300',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent/40',
                activeIndex === index ? 'size-3 opacity-100' : 'size-2.5 opacity-60 hover:opacity-85'
              )}
            />
          ))}
        </div>
      )}

      {images.length > 1 && (
        <p className="sr-only" aria-live="polite">
          Показано фото {activeIndex + 1} из {images.length}
        </p>
      )}
    </div>
  );
};

export const Wedding1PhotoSection = ({ content, isEngaged }: Wedding1PhotoSectionProps) => {
  const { polaroid } = content;
  const images = getPolaroidImages(polaroid);

  if (!polaroid.showPhoto) return null;

  return (
    <div className={cn(W1_CONTAINER, 'px-6 pb-16 pt-[86px]')}>
      <div className={cn('mx-auto w-full', POLAROID_MAX_WIDTH_CLASS)}>
        <Wedding1PhotoCarousel
          images={images}
          coupleNames={content.coupleNames}
          showFrame={polaroid.showFrame}
          isEngaged={isEngaged}
        />
      </div>
    </div>
  );
};
