import { cn } from '@/lib/utils';

type EveningTornEdgeProps = {
  className?: string;
  shape?: 'convex' | 'concave';
  placement?: 'top' | 'bottom';
};

const WAVE_PATH = {
  bottom: {
    convex: 'M0 0H1440V36C1080 92 360 4 0 48V0Z',
    concave: 'M0 0H1440V48C1080 4 360 92 0 36V0Z',
  },
  top: {
    /** зеркало нижней выпуклой */
    convex: 'M0 96H1440V48C1080 4 360 92 0 60V96Z',
    /** зеркало нижней вогнутой */
    concave: 'M0 96H1440V48C1080 92 360 4 0 60V96Z',
  },
} as const;

/** Красная плавная волна цвета eve-red */
export const EveningTornEdge = ({
  className,
  shape = 'convex',
  placement = 'bottom',
}: EveningTornEdgeProps) => (
  <div
    className={cn(
      'relative z-30 h-[48px] w-full text-eve-red leading-none',
      placement === 'bottom' ? '-mb-[46px]' : '-mt-[46px]',
      className
    )}
    aria-hidden
  >
    <svg
      className="block h-full w-full"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="currentColor" d={WAVE_PATH[placement][shape]} />
    </svg>
  </div>
);
