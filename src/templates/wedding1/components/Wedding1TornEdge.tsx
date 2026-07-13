import { W1_COLORS } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1TornEdgeProps = {
  position?: 'top' | 'bottom';
  className?: string;
};

const TOP_TORN_PATH =
  'M0 28 V10 L6 8 12 12 19 7 26 11 33 6 41 10 48 5 55 9 63 4 70 8 78 5 85 9 93 6 100 10 108 5 115 9 123 6 130 10 138 5 145 9 153 6 160 10 168 5 175 9 183 6 190 10 198 5 205 9 213 6 220 10 228 5 235 9 243 6 250 10 258 5 265 9 273 6 280 10 288 5 295 9 303 6 310 10 318 5 325 9 333 6 340 10 348 5 355 9 363 6 370 10 378 5 385 9 393 6 400 10 408 5 415 9 423 6 430 10 438 5 445 9 453 6 460 10 468 5 475 9 483 6 490 10 498 5 505 9 513 6 520 10 528 5 535 9 543 6 550 10 558 5 565 9 573 6 580 10 588 5 595 9 600 7 V28 Z';

const BOTTOM_TORN_PATH =
  'M0 0 V18 L6 20 12 16 19 21 26 17 33 22 41 18 48 23 55 19 63 24 70 20 78 23 85 19 93 22 100 18 108 23 115 19 123 22 130 18 138 23 145 19 153 22 160 18 168 23 175 19 183 22 190 18 198 23 205 19 213 22 220 18 228 23 235 19 243 22 250 18 258 23 265 19 273 22 280 18 288 23 295 19 303 22 310 18 318 23 325 19 333 22 340 18 348 23 355 19 363 22 370 18 378 23 385 19 393 22 400 18 408 23 415 19 423 22 430 18 438 23 445 19 453 22 460 18 468 23 475 19 483 22 490 18 498 23 505 19 513 22 520 18 528 23 535 19 543 22 550 18 558 23 565 19 573 22 580 18 588 23 595 19 600 21 V0 Z';

export const Wedding1TornEdge = ({ position = 'top', className }: Wedding1TornEdgeProps) => (
  <svg
    aria-hidden
    viewBox="0 0 600 28"
    preserveAspectRatio="none"
    className={cn('pointer-events-none block h-7 w-full', className)}
  >
    <path
      d={position === 'top' ? TOP_TORN_PATH : BOTTOM_TORN_PATH}
      fill={W1_COLORS.sky}
    />
  </svg>
);
