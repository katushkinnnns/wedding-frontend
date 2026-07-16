import type { ReactNode } from 'react';
import { EveningTornEdge } from '@/templates/evening/components/EveningTornEdge';
import { cn } from '@/lib/utils';

type EveningRedSectionProps = {
  children: ReactNode;
  tornTop?: boolean;
  tornBottom?: boolean | 'convex' | 'concave';
  className?: string;
  /** Размытая ткань: текстура через soft-light на ровном eve-red */
  fabricBackground?: string;
  /** Полноэкранный фон секции (cover), поверх базового eve-red */
  backgroundImage?: string;
  /** Звёздное небо как у календаря: только блёстки поверх eve-red (screen) */
  sparkleBackground?: string;
};

export const EveningRedSection = ({
  children,
  tornTop = false,
  tornBottom = false,
  className,
  fabricBackground,
  backgroundImage,
  sparkleBackground,
}: EveningRedSectionProps) => {
  const topShape = tornTop ? 'concave' : undefined;
  const bottomShape = tornBottom === true ? 'convex' : tornBottom || undefined;

  return (
  <section className="relative bg-eve-red text-white">
    {sparkleBackground && !backgroundImage && (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.32] mix-blend-soft-light"
          style={{ backgroundImage: `url(${sparkleBackground})` }}
        />
        <div className="absolute inset-0 bg-white/[0.04]" />
      </div>
    )}

    {backgroundImage && (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 size-full object-cover object-center"
          draggable={false}
        />
        <div className="absolute inset-0 bg-eve-red/20" />
      </div>
    )}

    {fabricBackground && !backgroundImage && !sparkleBackground && (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-[-80px] scale-110 bg-cover bg-center opacity-[0.55] mix-blend-soft-light blur-[20px]"
          style={{ backgroundImage: `url(${fabricBackground})` }}
        />
      </div>
    )}

    {topShape && <EveningTornEdge shape={topShape} placement="top" />}
    <div className={cn('relative z-10', className)}>{children}</div>
    {bottomShape && <EveningTornEdge shape={bottomShape} placement="bottom" />}
  </section>
  );
};
