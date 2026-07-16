import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type EveningSectionTitleProps = {
  children: ReactNode;
  split?: boolean;
  splitAt?: number;
  serif?: boolean;
  className?: string;
};

const SPLIT_LINE =
  'block font-eve-display text-[clamp(2.25rem,11vw,5rem)] uppercase leading-[0.95] tracking-wide';

export const EveningSectionTitle = ({
  children,
  split = false,
  splitAt,
  serif = false,
  className,
}: EveningSectionTitleProps) => {
  const text = String(children);

  if (split && splitAt !== undefined && text.length > 1) {
    const first = text.slice(0, splitAt).trim();
    const second = text.slice(splitAt).trim();
    return (
      <h2 className={cn('mx-auto flex w-full max-w-[460px] flex-col items-center px-1 text-center', className)}>
        <span className={cn(SPLIT_LINE, '-translate-x-[0.12em] sm:-translate-x-[0.32em]')}>
          {first}
        </span>
        {second ? (
          <span className={cn(SPLIT_LINE, 'mt-1 translate-x-[0.12em] sm:translate-x-[0.32em]')}>
            {second}
          </span>
        ) : null}
      </h2>
    );
  }

  if (split && text.includes(' ')) {
    const [first, ...rest] = text.split(' ');
    return (
      <h2 className={cn('mx-auto flex w-full max-w-[460px] flex-col items-center px-1 text-center', className)}>
        <span className={cn(SPLIT_LINE, '-translate-x-[0.12em] sm:-translate-x-[0.32em]')}>
          {first}
        </span>
        <span className={cn(SPLIT_LINE, 'mt-1 translate-x-[0.12em] sm:translate-x-[0.32em]')}>
          {rest.join(' ')}
        </span>
      </h2>
    );
  }

  return (
    <h2
      className={cn(
        'px-1 text-center font-eve-display text-[clamp(2.25rem,10vw,5rem)] uppercase leading-[0.95] tracking-wide',
        serif && 'font-eve-body normal-case',
        className,
      )}
    >
      {children}
    </h2>
  );
};
