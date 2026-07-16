import type { ReactNode } from 'react';
import { EveningTornEdge } from '@/templates/evening/components/EveningTornEdge';
import { cn } from '@/lib/utils';

type EveningBlackSectionProps = {
  children: ReactNode;
  tornTop?: boolean;
  tornBottom?: boolean | 'convex' | 'concave';
  backgroundImage?: string;
  /** Затемнение поверх фона; по умолчанию как у календаря */
  backgroundOverlay?: string;
  className?: string;
};

export const EveningBlackSection = ({
  children,
  tornTop = false,
  tornBottom = false,
  backgroundImage,
  backgroundOverlay = 'linear-gradient(rgba(10,10,10,0.35), rgba(10,10,10,0.55))',
  className,
}: EveningBlackSectionProps) => {
  const topShape = tornTop ? 'concave' : undefined;
  const bottomShape = tornBottom === true ? 'convex' : tornBottom || undefined;

  return (
  <section
    className={cn('relative bg-eve-black text-white', className)}
    style={
      backgroundImage
        ? {
            backgroundImage: `${backgroundOverlay}, url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }
        : undefined
    }
  >
    {topShape && <EveningTornEdge shape={topShape} placement="top" />}
    {children}
    {bottomShape && <EveningTornEdge shape={bottomShape} placement="bottom" />}
  </section>
  );
};
