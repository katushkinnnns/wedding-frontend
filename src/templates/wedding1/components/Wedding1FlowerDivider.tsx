import { W1_ASSETS } from '@/templates/wedding1/assets';
import { cn } from '@/lib/utils';

type Wedding1FlowerDividerProps = {
  className?: string;
};

export const Wedding1FlowerDivider = ({ className }: Wedding1FlowerDividerProps) => (
  <div
    aria-hidden
    className={cn(
      'pointer-events-none absolute inset-x-0 bottom-0 z-40 h-0 w-full overflow-visible',
      className,
    )}
  >
    <img
      src={W1_ASSETS.flowerGarland}
      alt=""
      draggable={false}
      className="absolute inset-x-0 top-0 w-full -translate-y-1/2 object-contain"
    />
  </div>
);
