import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { getPolaroidImages } from '@/lib/siteContent';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningOpenKeyButton } from '@/templates/evening/components/EveningOpenKeyButton';
import {
  formatEveningDateRu,
  getEveningCoupleInitials,
} from '@/templates/evening/theme';

type EveningOpenScreenProps = {
  content: SiteContent;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onOpeningStart: () => void;
  onOpen: () => void;
};

type Phase = 'idle' | 'opening';

const CURTAIN_DURATION_S = 3.1;
/** Мягкий разгон и плавное замедление — без рывка в начале */
const CURTAIN_EASE = [0.33, 0.0, 0.2, 1] as const;

const preloadOpenScreenAssets = (photoUrl?: string) => {
  [EVE_ASSETS.curtain, photoUrl]
    .filter(Boolean)
    .forEach((src) => {
      const image = new Image();
      image.src = src as string;
    });
};

export const EveningOpenScreen = ({
  content,
  canPlayMusic,
  onPlayMusic,
  onOpeningStart,
  onOpen,
}: EveningOpenScreenProps) => {
  const [phase, setPhase] = useState<Phase>('idle');
  const photos = getPolaroidImages(content.polaroid).map(resolveMediaUrl).filter(Boolean);
  const photoUrl = photos[0] || EVE_ASSETS.couplePhoto;
  const initials = getEveningCoupleInitials(content.coupleNames);
  const dateLabel = formatEveningDateRu(content.weddingDate);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isOpening = phase === 'opening';

  useEffect(() => {
    preloadOpenScreenAssets(photoUrl || undefined);
  }, [photoUrl]);

  useEffect(() => {
    if (!isOpening) return;

    const doneTimer = window.setTimeout(
      () => onOpen(),
      prefersReducedMotion ? 80 : CURTAIN_DURATION_S * 1000,
    );

    return () => window.clearTimeout(doneTimer);
  }, [isOpening, onOpen, prefersReducedMotion]);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    if (canPlayMusic) onPlayMusic?.();
    onOpeningStart();
    setPhase('opening');
  };

  const curtainMoveTransition = {
    duration: prefersReducedMotion ? 0.01 : CURTAIN_DURATION_S,
    ease: CURTAIN_EASE,
  };

  return (
    <div
      className={
        isOpening
          ? 'pointer-events-none fixed inset-0 z-[240] bg-transparent'
          : 'fixed inset-0 z-[240] bg-eve-black'
      }
      aria-label="Экран открытия приглашения"
      aria-hidden={isOpening}
    >
      <div className="relative h-full w-full overflow-hidden">
        <div
          className="absolute inset-0 z-0 overflow-hidden transition-opacity duration-700 ease-out"
          style={{ opacity: isOpening ? 1 : 0 }}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              alt=""
              className="absolute inset-0 size-full object-cover object-[center_28%] sm:object-center"
              loading="eager"
              decoding="async"
              draggable={false}
            />
          ) : (
            <div className="size-full bg-gradient-to-b from-eve-red to-eve-black" />
          )}
        </div>

        {isOpening ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-5 pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center">
            <p className="max-w-full text-balance font-eve-script text-[clamp(2.5rem,12vw,5.25rem)] leading-none text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
              {initials}
            </p>
            <p className="mt-3 max-w-full px-1 font-eve-body text-[clamp(0.95rem,3.6vw,1.4rem)] tracking-[0.08em] text-white/90 sm:tracking-[0.14em]">
              {dateLabel}
            </p>
          </div>
        ) : null}

        <motion.div
          className="absolute inset-y-0 left-0 z-30 w-[52%] overflow-hidden will-change-transform"
          initial={{ x: 0 }}
          animate={isOpening ? { x: '-105%' } : { x: 0 }}
          transition={curtainMoveTransition}
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${EVE_ASSETS.curtain})`,
              backgroundSize: 'cover',
              backgroundPosition: 'left center',
            }}
          />
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/40 to-transparent" />
        </motion.div>

        <motion.div
          className="absolute inset-y-0 right-0 z-30 w-[52%] overflow-hidden will-change-transform"
          initial={{ x: 0 }}
          animate={isOpening ? { x: '105%' } : { x: 0 }}
          transition={curtainMoveTransition}
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${EVE_ASSETS.curtain})`,
              backgroundSize: 'cover',
              backgroundPosition: 'right center',
            }}
          />
          <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/40 to-transparent" />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 z-[35] flex flex-col items-center justify-center px-6 text-center transition-opacity duration-700 ease-out"
          style={{ opacity: phase === 'idle' ? 1 : 0 }}
        >
          <div className="flex w-full max-w-[min(100%,340px)] flex-col items-center px-1">
            <p className="max-w-full text-balance text-center font-eve-script text-[clamp(2.5rem,12vw,5.25rem)] leading-none text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]">
              {initials}
            </p>

            <p className="mt-6 w-[min(320px,88vw)] text-center font-eve-body text-[clamp(0.95rem,3.4vw,1.25rem)] leading-snug text-white/92">
              Добро пожаловать на премьеру нашей истории любви
            </p>

            <EveningOpenKeyButton
              isIdle={phase === 'idle'}
              isOpening={isOpening}
              onOpen={handleOpen}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
