import { cn } from '@/lib/utils';

type EveningStarProps = {
  className?: string;
};

/** Декоративная звезда — инлайн SVG, без внешних ассетов */
export const EveningStar = ({ className }: EveningStarProps) => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden
    className={cn('size-5 shrink-0 text-white', className)}
  >
    <path d="M10 0C10.3646 5.36457 14.6354 9.63541 20 10C14.6354 10.3646 10.3646 14.6354 10 20C9.63541 14.6354 5.36457 10.3646 0 10C5.36457 9.63541 9.63541 5.36457 10 0Z" />
  </svg>
);
