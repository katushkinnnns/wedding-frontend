import { type ReactNode } from 'react';
import { Wedding1FlowerDivider } from '@/templates/wedding1/components/Wedding1FlowerDivider';
import { Wedding1SkyBackdrop } from '@/templates/wedding1/components/Wedding1SkyBackdrop';
import {
  Wedding1WaveEdge,
  WEDDING1_WAVE_BOTTOM_CLASS,
  WEDDING1_WAVE_EDGE_HEIGHT,
  WEDDING1_WHITE_WAVE_MASK_STYLE,
} from '@/templates/wedding1/components/Wedding1WaveEdge';
import { cn } from '@/lib/utils';

type Wedding1WhiteSectionProps = {
  children: ReactNode;
  className?: string;
  showGarlandBottom?: boolean;
  waveTop?: boolean;
  /** Подтянуть под голубую волну сверху — единый стык с sky-блоком */
  overlapTop?: boolean;
  waveBottom?: boolean;
};

export const Wedding1WhiteSection = ({
  children,
  className,
  showGarlandBottom = false,
  waveTop = false,
  overlapTop = false,
  waveBottom = false,
}: Wedding1WhiteSectionProps) => (
  <div
    className={cn('relative overflow-visible bg-white', overlapTop ? '' : 'w1-white-luxe', className)}
    style={{
      ...(overlapTop
        ? {
            marginTop: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)`,
            paddingTop: WEDDING1_WAVE_EDGE_HEIGHT,
          }
        : waveTop
          ? { marginTop: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)` }
          : {}),
      ...(waveBottom ? { marginBottom: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)` } : {}),
    }}
  >
    {overlapTop && (
      <>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-8 overflow-hidden"
          style={{ marginTop: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)` }}
        >
          <Wedding1SkyBackdrop className="absolute inset-x-0 -top-full bottom-0" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-8 bg-white"
          style={{
            marginTop: `calc(${WEDDING1_WAVE_EDGE_HEIGHT} * -1)`,
            ...WEDDING1_WHITE_WAVE_MASK_STYLE,
          }}
        />
      </>
    )}

    {waveTop && <Wedding1WaveEdge fill="sky" className="relative z-10" />}
    <div className={cn(overlapTop && 'relative z-10')}>{children}</div>
    {waveBottom && !showGarlandBottom && (
      <Wedding1WaveEdge fill="white" className={WEDDING1_WAVE_BOTTOM_CLASS} />
    )}
    {showGarlandBottom && <Wedding1FlowerDivider />}
  </div>
);
