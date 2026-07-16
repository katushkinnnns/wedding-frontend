import { EVE_ASSETS } from '@/templates/evening/assets';
import { cn } from '@/lib/utils';

type EveningWineBottleDecorProps = {
  className?: string;
};

/** Бутылка + бокал по референсу — белый рисунок, без красного */
export const EveningWineBottleDecor = ({ className }: EveningWineBottleDecorProps) => (
  <img
    src={`${EVE_ASSETS.wineBottleGlass}?v=8`}
    alt=""
    aria-hidden
    draggable={false}
    className={cn('pointer-events-none select-none object-contain', className)}
  />
);
