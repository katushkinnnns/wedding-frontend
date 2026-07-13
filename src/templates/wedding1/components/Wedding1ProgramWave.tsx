import { useCallback, useLayoutEffect, useState, type RefObject } from 'react';
import { buildSerpentinePath, createProgramWavePoints } from '@/templates/wedding1/components/wedding1ProgramWavePath';
import { cn } from '@/lib/utils';

type Wedding1ProgramWaveProps = {
  containerRef: RefObject<HTMLElement | null>;
  itemRefs: RefObject<(HTMLElement | null)[]>;
  aligns: Array<'left' | 'right'>;
  className?: string;
};

type WaveSize = {
  width: number;
  height: number;
};

export const Wedding1ProgramWave = ({
  containerRef,
  itemRefs,
  aligns,
  className,
}: Wedding1ProgramWaveProps) => {
  const [path, setPath] = useState('');
  const [size, setSize] = useState<WaveSize>({ width: 0, height: 0 });

  const updatePath = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    if (containerRect.width <= 0 || containerRect.height <= 0) return;

    const centerX = containerRect.width / 2;
    const itemPoints: Array<{ x: number; y: number }> = [];

    itemRefs.current?.forEach((item, index) => {
      if (!item) return;

      const anchor = item.querySelector<HTMLElement>('[data-program-anchor="true"]');
      const targetRect = (anchor ?? item).getBoundingClientRect();
      const align = aligns[index] ?? 'left';

      const anchorX =
        align === 'left'
          ? targetRect.right - containerRect.left
          : targetRect.left - containerRect.left;

      itemPoints.push({
        x: anchorX,
        y: targetRect.top - containerRect.top + targetRect.height * 0.38,
      });
    });

    if (itemPoints.length === 0) return;

    const wavePoints = createProgramWavePoints(centerX, itemPoints);
    const lastPoint = wavePoints[wavePoints.length - 1];
    const waveHeight = Math.min(containerRect.height, lastPoint.y + 6);

    setPath(buildSerpentinePath(wavePoints));
    setSize({ width: containerRect.width, height: waveHeight });
  }, [aligns, containerRef, itemRefs]);

  useLayoutEffect(() => {
    updatePath();

    const container = containerRef.current;
    if (!container) return;

    let resizeTimer: number | null = null;

    const scheduleUpdate = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(updatePath, 80);
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(container);

    itemRefs.current?.forEach((item) => {
      if (item) resizeObserver.observe(item);
    });

    window.addEventListener('resize', scheduleUpdate);

    const animationTimer = window.setTimeout(updatePath, 900);

    return () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.clearTimeout(animationTimer);
      resizeObserver.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [containerRef, itemRefs, updatePath, aligns.length]);

  if (!path || size.width === 0 || size.height === 0) return null;

  return (
    <svg
      aria-hidden
      className={cn(
        'w1-program-wave pointer-events-none absolute top-0 left-0 w-full overflow-hidden',
        className
      )}
      style={{ height: size.height }}
      viewBox={`0 0 ${size.width} ${size.height}`}
      fill="none"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
