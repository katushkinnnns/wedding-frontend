import { type ReactNode } from 'react';
import { Wedding1FlowerDivider } from '@/templates/wedding1/components/Wedding1FlowerDivider';
import { Wedding1SkyBackdrop } from '@/templates/wedding1/components/Wedding1SkyBackdrop';
import {
  Wedding1WaveEdge,
  WEDDING1_WAVE_EDGE_HEIGHT,
} from '@/templates/wedding1/components/Wedding1WaveEdge';
import { cn } from '@/lib/utils';

type Wedding1SkySectionProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  showGarlandBottom?: boolean;
  waveTop?: boolean;
};

export const Wedding1SkySection = ({
  children,
  className,
  contentClassName,
  showGarlandBottom = false,
  waveTop = false,
}: Wedding1SkySectionProps) => (
  <div
    className={cn('relative overflow-visible', className)}
    style={{
      ...(waveTop ? { marginTop: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)` } : {}),
    }}
  >
    {waveTop && <Wedding1WaveEdge fill="sky" className="relative z-10" />}

    <div className="w1-sky-luxe relative bg-w1-sky">
      <Wedding1SkyBackdrop />
      <div className={cn('relative z-10', contentClassName)}>{children}</div>
    </div>

    {showGarlandBottom && <Wedding1FlowerDivider />}
  </div>
);
