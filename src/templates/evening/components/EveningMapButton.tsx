import type { KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

type EveningMapButtonProps = {
  href: string;
  label?: string;
  className?: string;
};

export const EveningMapButton = ({
  href,
  label = 'посмотреть на карте',
  className,
}: EveningMapButtonProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={0}
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn(
        'inline-flex h-[55px] w-full max-w-[286px] min-w-0 items-center justify-center border border-white/80 px-4 sm:px-8',
        'font-eve-body text-[clamp(1rem,3.5vw,1.5rem)] uppercase tracking-wide text-white',
        'transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
        className,
      )}
    >
      {label}
    </a>
  );
};
