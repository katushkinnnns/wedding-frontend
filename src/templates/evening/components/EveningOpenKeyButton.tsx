import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { cn } from '@/lib/utils';

const KEY_FADE_TRANSITION = {
  duration: 0.38,
  ease: [0.22, 0.61, 0.36, 1] as const,
};

type EveningOpenKeyButtonProps = {
  isIdle: boolean;
  isOpening: boolean;
  onOpen: () => void;
};

/** Золотой ключ — лёгкий набор эффектов */
export const EveningOpenKeyButton = ({
  isIdle,
  isOpening,
  onOpen,
}: EveningOpenKeyButtonProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  if (!isIdle && !isOpening) return null;

  return (
    <motion.div
      className="pointer-events-none mt-10 flex flex-col items-center"
      initial={{ opacity: 1, scale: 1 }}
      animate={isOpening ? { opacity: 0, scale: 0.92, y: 14 } : { opacity: 1, scale: 1, y: 0 }}
      transition={KEY_FADE_TRANSITION}
    >
      <p className="mb-4 font-eve-body text-[clamp(1rem,3.4vw,1.2rem)] uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:tracking-[0.34em]">
        Открыть
      </p>

      <button
        type="button"
        onClick={onOpen}
        onKeyDown={handleKeyDown}
        disabled={!isIdle}
        className={cn('eve-open-key pointer-events-auto', isIdle && 'eve-open-key--idle')}
        aria-label="Открыть приглашение"
        tabIndex={isIdle ? 0 : -1}
      >
        <span className="eve-open-key__aura" aria-hidden />
        <img
          src={EVE_ASSETS.openKey}
          alt=""
          aria-hidden
          className="eve-open-key__img"
          draggable={false}
        />
        <span className="eve-open-key__glint" aria-hidden />
      </button>
    </motion.div>
  );
};
