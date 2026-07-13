import { forwardRef } from 'react';
import { Wedding1StaggerIn } from '@/templates/wedding1/components/Wedding1StaggerIn';
import { cn } from '@/lib/utils';

type Wedding1ProgramItemProps = {
  time: string;
  title: string;
  description?: string;
  align: 'left' | 'right';
  delay?: number;
};

type ProgramCopyProps = {
  time: string;
  title: string;
  description?: string;
  align: 'left' | 'right';
};

const ProgramCopy = ({ time, title, description, align }: ProgramCopyProps) => (
  <div className={cn(align === 'right' ? 'text-right' : 'text-left')}>
    <p className="font-w1-body text-[clamp(1.25rem,4.2vw,1.65rem)] leading-none text-w1-accent">
      {time}
    </p>
    <p className="mt-1.5 font-w1-heading text-[clamp(0.95rem,3.4vw,1.35rem)] uppercase leading-snug tracking-wide text-black sm:mt-2">
      {title}
    </p>
    {description ? (
      <p
        className={cn(
          'mt-1.5 font-w1-body text-xs leading-relaxed text-black/55 sm:mt-2 sm:max-w-[240px] sm:text-sm',
          align === 'right' ? 'sm:ml-auto' : ''
        )}
      >
        {description}
      </p>
    ) : null}
  </div>
);

export const Wedding1ProgramItem = forwardRef<HTMLDivElement, Wedding1ProgramItemProps>(
  ({ time, title, description, align, delay = 0 }, ref) => {
    const isLeft = align === 'left';
    const copyProps = { time, title, description };

    return (
      <Wedding1StaggerIn delay={delay}>
        <div
          ref={ref}
          className="relative z-10 grid grid-cols-[minmax(0,1fr)_12px_minmax(0,1fr)] items-start gap-x-3 sm:gap-x-6"
        >
          <div
            className={cn('min-w-0', !isLeft && 'invisible')}
            aria-hidden={!isLeft}
            data-program-anchor={isLeft ? 'true' : undefined}
          >
            {isLeft ? <ProgramCopy {...copyProps} align="right" /> : null}
          </div>

          <div aria-hidden className="min-h-px" />

          <div
            className={cn('min-w-0', isLeft && 'invisible')}
            aria-hidden={isLeft}
            data-program-anchor={!isLeft ? 'true' : undefined}
          >
            {!isLeft ? <ProgramCopy {...copyProps} align="left" /> : null}
          </div>
        </div>
      </Wedding1StaggerIn>
    );
  }
);

Wedding1ProgramItem.displayName = 'Wedding1ProgramItem';
