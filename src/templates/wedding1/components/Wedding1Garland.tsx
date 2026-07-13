import { cn } from '@/lib/utils';

type Wedding1GarlandProps = {
  className?: string;
};

const PASTEL_BLUES = [
  '#b8d9f6',
  '#9ec8ef',
  '#d2ebfc',
  '#8ebde8',
  '#c5e2f8',
  '#a5d0f2',
  '#7eb3e3',
  '#dceffc',
  '#93c4ea',
  '#b0d5f4',
  '#e3f2fc',
  '#86b9e6',
] as const;

const GARLAND_BEADS = [
  { cx: 52, cy: 24, r: 3.1, color: PASTEL_BLUES[0] },
  { cx: 88, cy: 30, r: 2.6, color: PASTEL_BLUES[1] },
  { cx: 124, cy: 34, r: 3.4, color: PASTEL_BLUES[2] },
  { cx: 162, cy: 36, r: 2.8, color: PASTEL_BLUES[3] },
  { cx: 200, cy: 35, r: 3.2, color: PASTEL_BLUES[4] },
  { cx: 238, cy: 32, r: 2.5, color: PASTEL_BLUES[5] },
  { cx: 276, cy: 30, r: 3.5, color: PASTEL_BLUES[6] },
  { cx: 314, cy: 28, r: 2.7, color: PASTEL_BLUES[7] },
  { cx: 352, cy: 30, r: 3.3, color: PASTEL_BLUES[8] },
  { cx: 390, cy: 32, r: 2.6, color: PASTEL_BLUES[9] },
  { cx: 428, cy: 35, r: 3.1, color: PASTEL_BLUES[10] },
  { cx: 466, cy: 34, r: 2.9, color: PASTEL_BLUES[11] },
  { cx: 504, cy: 30, r: 3.2, color: PASTEL_BLUES[0] },
  { cx: 540, cy: 24, r: 2.7, color: PASTEL_BLUES[1] },
] as const;

const PASTEL_VINE = '#a8cceb';
const PASTEL_VINE_LIGHT = '#d4e8f7';

export const Wedding1Garland = ({ className }: Wedding1GarlandProps) => (
  <svg
    viewBox="0 0 592 52"
    aria-hidden
    className={cn('mx-auto h-12 w-full max-w-[520px]', className)}
    preserveAspectRatio="xMidYMid meet"
  >
    <path
      d="M40 16 L40 12"
      fill="none"
      stroke={PASTEL_VINE}
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M552 16 L552 12"
      fill="none"
      stroke={PASTEL_VINE}
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.55"
    />

    <path
      d="M40 16 C130 38, 462 38, 552 16"
      fill="none"
      stroke={PASTEL_VINE}
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.45"
    />
    <path
      d="M40 16 C130 38, 462 38, 552 16"
      fill="none"
      stroke={PASTEL_VINE_LIGHT}
      strokeWidth="0.45"
      strokeLinecap="round"
      opacity="0.7"
      transform="translate(0 1.2)"
    />

    {GARLAND_BEADS.map((bead, index) => (
      <g key={index}>
        <circle cx={bead.cx} cy={bead.cy} r={bead.r} fill={bead.color} opacity="0.95" />
        <circle
          cx={bead.cx - bead.r * 0.28}
          cy={bead.cy - bead.r * 0.28}
          r={bead.r * 0.28}
          fill="#ffffff"
          opacity="0.55"
        />
        <circle
          cx={bead.cx}
          cy={bead.cy}
          r={bead.r}
          fill="none"
          stroke="#ffffff"
          strokeWidth="0.45"
          opacity="0.65"
        />
      </g>
    ))}

    <g transform="translate(296 28)">
      <circle cx="0" cy="0" r="4.2" fill={PASTEL_BLUES[6]} opacity="0.92" />
      <circle cx="-1.2" cy="-1.2" r="1.1" fill="#ffffff" opacity="0.6" />
      <circle cx="0" cy="0" r="4.2" fill="none" stroke="#ffffff" strokeWidth="0.55" opacity="0.7" />
    </g>
  </svg>
);
