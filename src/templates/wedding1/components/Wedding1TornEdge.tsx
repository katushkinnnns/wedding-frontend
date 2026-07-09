import { cn } from '@/lib/utils';

type Wedding1TornEdgeProps = {
  position?: 'top' | 'bottom';
  className?: string;
};

export const Wedding1TornEdge = ({ position = 'top', className }: Wedding1TornEdgeProps) => (
  <div
    aria-hidden
    className={cn(
      'pointer-events-none h-8 w-full bg-w1-sky',
      position === 'top' ? 'w1-torn-edge-top' : 'w1-torn-edge-bottom',
      className
    )}
  />
);
