import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { getPolaroidImages } from '@/lib/siteContent';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const CAROUSEL_INTERVAL_MS = 3000;
const CAROUSEL_TRANSITION_S = 0.85;

type PolaroidCardProps = {
  imageUrl: string;
  alt: string;
  showFrame: boolean;
  rotation: number;
  eager?: boolean;
};

const PolaroidCard = ({ imageUrl, alt, showFrame, rotation, eager = false }: PolaroidCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const resolvedUrl = resolveMediaUrl(imageUrl);

  useEffect(() => {
    setIsLoaded(false);
    if (!resolvedUrl) return;

    const img = new Image();
    img.src = resolvedUrl;
    img.onload = () => setIsLoaded(true);

    return () => {
      img.onload = null;
    };
  }, [resolvedUrl]);

  return (
    <div
      className={cn(
        'relative w-full min-w-0',
        showFrame &&
          'rounded-sm bg-white p-4 pb-14 shadow-[0_12px_40px_rgba(44,44,44,0.14)]'
      )}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {resolvedUrl ? (
        <div className="relative w-full overflow-hidden rounded-sm">
          {!isLoaded && (
            <div
              className="absolute inset-0 min-h-[320px] animate-pulse bg-sand/25"
              aria-hidden
            />
          )}
          <img
            src={resolvedUrl}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={cn(
              'h-auto w-full object-contain grayscale transition-opacity duration-300',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
          />
        </div>
      ) : (
        <div className="invite-body flex min-h-[320px] w-full items-center justify-center rounded-sm bg-charcoal/5 text-charcoal/40">
          Фото пары
        </div>
      )}
    </div>
  );
};

const PolaroidCarousel = ({
  images,
  coupleNames,
  showFrame,
}: {
  images: string[];
  coupleNames: string;
  showFrame: boolean;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (images.length <= 1 || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [images.length, prefersReducedMotion]);

  useEffect(() => {
    const nextIndex = (activeIndex + 1) % images.length;
    const nextUrl = resolveMediaUrl(images[nextIndex]);
    if (!nextUrl) return;

    const preload = new Image();
    preload.src = nextUrl;
  }, [activeIndex, images]);

  if (images.length === 0) {
    return (
      <PolaroidCard imageUrl="" alt={coupleNames} showFrame={showFrame} rotation={-1} eager />
    );
  }

  if (images.length === 1) {
    return (
      <PolaroidCard
        imageUrl={images[0]}
        alt={`${coupleNames} — фото 1`}
        showFrame={showFrame}
        rotation={-1}
        eager
      />
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="relative min-h-[340px]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={`${images[activeIndex]}-${activeIndex}`}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: CAROUSEL_TRANSITION_S, ease: [0.4, 0, 0.2, 1] }}
          >
            <PolaroidCard
              imageUrl={images[activeIndex]}
              alt={`${coupleNames} — фото ${activeIndex + 1}`}
              showFrame={showFrame}
              rotation={activeIndex % 2 === 0 ? -1 : 1}
              eager={activeIndex === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="sr-only" aria-live="polite">
        Показано фото {activeIndex + 1} из {images.length}
      </p>
    </div>
  );
};

export const PolaroidSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const { polaroid } = content;
  const images = getPolaroidImages(polaroid);

  if (!polaroid.showPhoto) return null;

  return (
    <section className={cn('px-6', spacing.heroTop, spacing.heroBottom)}>
      <div className="mx-auto max-w-3xl">
        <PolaroidCarousel
          images={images}
          coupleNames={content.coupleNames}
          showFrame={polaroid.showFrame}
        />
      </div>
    </section>
  );
};
