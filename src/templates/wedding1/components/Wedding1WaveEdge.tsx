import { W1_COLORS } from '@/templates/wedding1/theme';
import { Wedding1SkyBackdrop } from '@/templates/wedding1/components/Wedding1SkyBackdrop';
import { cn } from '@/lib/utils';

type Wedding1WaveEdgeProps = {
  fill?: 'white' | 'sky';
  className?: string;
};

const WHITE_OVER_SKY_WAVE =
  'M0 18 C80 4 120 30 200 16 C280 2 320 30 400 16 C480 2 520 30 600 18 V32 H0 Z';

const SKY_UNDER_WHITE_WAVE =
  'M0 14 C80 28 120 2 200 16 C280 30 320 2 400 16 C480 30 520 2 600 14 V0 H0 Z';

const skyWaveMaskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 32" preserveAspectRatio="none"><path d="${SKY_UNDER_WHITE_WAVE}" fill="white"/></svg>`;

const whiteWaveMaskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 32" preserveAspectRatio="none"><path d="${WHITE_OVER_SKY_WAVE}" fill="white"/></svg>`;

const maskStyle = (svg: string) => ({
  maskImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
  WebkitMaskImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
});

export const WEDDING1_SKY_WAVE_MASK_STYLE = maskStyle(skyWaveMaskSvg);

export const WEDDING1_WHITE_WAVE_MASK_STYLE = maskStyle(whiteWaveMaskSvg);

export const WEDDING1_WAVE_EDGE_HEIGHT = '2rem';

export const WEDDING1_WAVE_BOTTOM_CLASS =
  'absolute inset-x-0 bottom-0 z-30 translate-y-[calc(100%-1px)]';

export const Wedding1WaveEdge = ({ fill = 'white', className }: Wedding1WaveEdgeProps) => {
  if (fill === 'sky') {
    return (
      <div
        aria-hidden
        className={cn('pointer-events-none relative block h-8 w-full overflow-hidden', className)}
        style={WEDDING1_SKY_WAVE_MASK_STYLE}
      >
        <Wedding1SkyBackdrop />
      </div>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 600 32"
      preserveAspectRatio="none"
      className={cn('pointer-events-none block h-8 w-full', className)}
    >
      <path d={WHITE_OVER_SKY_WAVE} fill={W1_COLORS.white} />
    </svg>
  );
};
