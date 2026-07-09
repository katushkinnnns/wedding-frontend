import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type MusicNoteIconProps = {
  isPlaying?: boolean;
  className?: string;
};

export const MusicNoteIcon = ({ isPlaying = false, className }: MusicNoteIconProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <span
      className={cn(
        'relative inline-flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-charcoal/20 bg-white shadow-sm',
        className
      )}
      aria-hidden
    >
      <motion.span
        className="absolute inset-[3px] rounded-full"
        animate={isPlaying && !prefersReducedMotion ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isPlaying && !prefersReducedMotion
            ? { duration: 9, repeat: Infinity, ease: 'linear' }
            : { duration: 0.25 }
        }
      >
        <svg viewBox="0 0 72 72" className="h-full w-full">
          <circle cx="36" cy="36" r="35" fill="#111111" />
          <circle cx="36" cy="36" r="30" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.18" />
          <circle cx="36" cy="36" r="24" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.14" />
          <circle cx="36" cy="36" r="18" fill="none" stroke="#ffffff" strokeWidth="0.45" opacity="0.12" />
          <circle cx="36" cy="36" r="12" fill="#f5f5f5" stroke="#111111" strokeWidth="1" />
          <circle cx="36" cy="36" r="2.5" fill="#111111" />
        </svg>
      </motion.span>

      {!isPlaying && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="ml-0.5 h-0 w-0 border-y-[7px] border-y-transparent border-l-[11px] border-l-charcoal" />
        </span>
      )}
    </span>
  );
};
