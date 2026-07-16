import { cn } from '@/lib/utils';

type EveningWeddingRingsProps = {
  className?: string;
  /** На desktop лёгкое покачивание; на mobile отключено в CSS */
  animate?: boolean;
};

/**
 * Реалистичные кольца в цвете числа календаря (#fff6ea).
 * Бесконечное покачивание только на desktop (см. eveningFonts.css).
 */
export const EveningWeddingRings = ({ className, animate = true }: EveningWeddingRingsProps) => (
  <svg
    aria-hidden
    viewBox="0 0 96 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(
      'pointer-events-none drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]',
      animate && 'eve-wedding-rings-sway',
      className,
    )}
  >
    <defs>
      <linearGradient id="eve-ring-metal" x1="10%" y1="5%" x2="90%" y2="95%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="28%" stopColor="#fff6ea" />
        <stop offset="62%" stopColor="#f0e0c4" />
        <stop offset="100%" stopColor="#d4c0a0" />
      </linearGradient>
      <linearGradient id="eve-ring-shine" x1="15%" y1="0%" x2="70%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="40%" stopColor="#fff6ea" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#fff6ea" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="eve-ring-rim-shadow" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#fff6ea" stopOpacity="0" />
        <stop offset="100%" stopColor="#8a7358" stopOpacity="0.45" />
      </linearGradient>
      <linearGradient id="eve-heart-ivory" x1="30%" y1="10%" x2="70%" y2="90%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#fff6ea" />
        <stop offset="100%" stopColor="#e8d5b5" />
      </linearGradient>
    </defs>

    <g transform="rotate(-14 38 52)">
      <path
        d="M 54 58 A 19.5 19.5 0 1 1 22 48"
        stroke="url(#eve-ring-metal)"
        strokeWidth="6.2"
        strokeLinecap="butt"
      />
      <path
        d="M 53.2 56.5 A 16.4 16.4 0 1 1 24.5 48.5"
        stroke="url(#eve-ring-shine)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>

    <g transform="rotate(14 56 52)">
      <circle cx="56" cy="52" r="19.5" stroke="url(#eve-ring-metal)" strokeWidth="6.2" />
      <path
        d="M 40 44 A 16.4 16.4 0 0 1 72 44"
        stroke="url(#eve-ring-shine)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M 41 60 A 16.4 16.4 0 0 0 71 60"
        stroke="url(#eve-ring-rim-shadow)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </g>

    <g transform="rotate(-14 38 52)">
      <path
        d="M 22 48 A 19.5 19.5 0 0 1 54 58"
        stroke="url(#eve-ring-metal)"
        strokeWidth="6.2"
        strokeLinecap="butt"
      />
      <path
        d="M 24.5 48.5 A 16.4 16.4 0 0 1 42 36.2"
        stroke="url(#eve-ring-shine)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>

    <path
      d="
        M 32.5 27.5
        C 32.5 27.5 26.2 22.2 26.2 18.4
        C 26.2 16.2 27.8 14.6 29.8 14.6
        C 31.1 14.6 32.1 15.4 32.5 16.8
        C 32.9 15.4 33.9 14.6 35.2 14.6
        C 37.2 14.6 38.8 16.2 38.8 18.4
        C 38.8 22.2 32.5 27.5 32.5 27.5 Z
      "
      fill="url(#eve-heart-ivory)"
      stroke="#fff6ea"
      strokeWidth="0.5"
      opacity="0.97"
    />
  </svg>
);
