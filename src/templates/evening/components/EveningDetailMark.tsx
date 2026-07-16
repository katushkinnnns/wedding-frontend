import { cn } from '@/lib/utils';

type EveningDetailMarkProps = {
  className?: string;
};

/** «!» из сердца и точки — маркер пункта в «Пожеланиях» */
export const EveningDetailMark = ({ className }: EveningDetailMarkProps) => (
  <svg
    viewBox="0 0 12 20"
    fill="currentColor"
    aria-hidden
    className={cn('mt-3 h-[17px] w-[10px] shrink-0 text-white', className)}
  >
    {/* Сердце */}
    <path d="M6 1.1 C4.5 0, 2 0.35, 1.9 2.7 C1.8 5.2, 6 10, 6 10 C6 10, 10.2 5.2, 10.1 2.7 C10 0.35, 7.5 0, 6 1.1 Z" />
    {/* Точка */}
    <circle cx="6" cy="17.2" r="2.1" />
  </svg>
);
