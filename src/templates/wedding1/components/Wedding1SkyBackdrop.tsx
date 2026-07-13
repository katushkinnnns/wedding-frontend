import { W1_ASSETS } from '@/templates/wedding1/assets';
import { cn } from '@/lib/utils';

type Wedding1SkyBackdropProps = {
  className?: string;
};

export const Wedding1SkyBackdrop = ({ className }: Wedding1SkyBackdropProps) => (
  <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
    <div className="absolute inset-0 w1-sky-luxe bg-w1-sky" />
    <div
      className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.5]"
      style={{ backgroundImage: `url(${W1_ASSETS.lettersBg})` }}
    />
  </div>
);
