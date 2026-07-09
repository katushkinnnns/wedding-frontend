import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

const MARKER_OFFSET = 4;
const HEART_SIZE = 20;
const FILL_ZONE = HEART_SIZE * 2.6;
const PASS_THRESHOLD = 0.16;

const smoothstep = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

const OutlineHeart = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
  >
    <path d={HEART_PATH} />
  </svg>
);

const FilledHeart = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
    <path d={HEART_PATH} />
  </svg>
);

type TimelineHeartProps = {
  fillProgress: number;
};

const TimelineHeart = ({ fillProgress }: TimelineHeartProps) => (
  <div className="relative h-5 w-5">
    <OutlineHeart className="absolute h-5 w-5" />
    <div
      className="absolute inset-0 text-red-600"
      style={{
        opacity: fillProgress,
        transform: `scale(${0.5 + fillProgress * 0.5})`,
        transformOrigin: 'center center',
      }}
    >
      <FilledHeart className="h-5 w-5" />
    </div>
  </div>
);

const getLeaderTop = (tops: number[], activePosition: number) => {
  if (tops.length === 0) return 0;
  if (tops.length === 1) return tops[0];

  const clamped = Math.min(Math.max(activePosition, 0), tops.length - 1);
  const lowerIndex = Math.floor(clamped);
  const upperIndex = Math.min(lowerIndex + 1, tops.length - 1);
  const ratio = clamped - lowerIndex;

  return tops[lowerIndex] + ratio * (tops[upperIndex] - tops[lowerIndex]);
};

/** Плавное заполнение: 0 у контура → 1 при совпадении с лидером */
const getHeartFillProgress = (
  index: number,
  leaderTop: number,
  markerTop: number,
  activePosition: number,
  lastIndex: number
) => {
  const permanentlyFilled =
    index < lastIndex
      ? activePosition > index + PASS_THRESHOLD
      : activePosition >= lastIndex - 0.001;

  if (permanentlyFilled) return 1;

  const distance = Math.abs(leaderTop - markerTop);
  const raw = 1 - distance / FILL_ZONE;
  return smoothstep(raw);
};

export const ProgramSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [markerTops, setMarkerTops] = useState<number[]>([]);
  const [activePosition, setActivePosition] = useState(0);

  const programCount = content.program.length;
  const lastIndex = Math.max(programCount - 1, 0);

  const updateMarkerTops = useCallback(() => {
    const container = timelineRef.current;
    if (!container || programCount === 0) return;

    const tops = itemRefs.current.map((item) => {
      if (!item) return 0;
      return item.offsetTop + MARKER_OFFSET;
    });

    setMarkerTops(tops);
  }, [programCount]);

  const updateScrollProgress = useCallback(() => {
    const section = sectionRef.current;
    if (!section || programCount <= 1) {
      setActivePosition(0);
      return;
    }

    const rect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const startY = viewportHeight * 0.82;
    const endY = viewportHeight * 0.18;
    const scrollableDistance = rect.height + (startY - endY);
    const traveled = startY - rect.top;
    const progress = Math.min(1, Math.max(0, traveled / scrollableDistance));

    setActivePosition(progress * lastIndex);
  }, [lastIndex, programCount]);

  useLayoutEffect(() => {
    updateMarkerTops();
    updateScrollProgress();
    window.addEventListener('resize', updateMarkerTops);

    const resizeObserver = new ResizeObserver(updateMarkerTops);
    if (timelineRef.current) resizeObserver.observe(timelineRef.current);

    return () => {
      window.removeEventListener('resize', updateMarkerTops);
      resizeObserver.disconnect();
    };
  }, [updateMarkerTops, updateScrollProgress, content.program]);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      updateScrollProgress();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [updateScrollProgress]);

  const leaderTop = getLeaderTop(markerTops, activePosition);
  const fillProgresses = markerTops.map((top, index) =>
    getHeartFillProgress(index, leaderTop, top, activePosition, lastIndex)
  );
  const allFilled = fillProgresses.length > 0 && fillProgresses.every((progress) => progress >= 0.99);
  const leaderOverlapProgress = markerTops.reduce((max, top, index) => {
    const distance = Math.abs(leaderTop - top);
    if (distance > FILL_ZONE) return max;
    return Math.max(max, fillProgresses[index]);
  }, 0);
  const showLeader =
    programCount > 1 &&
    markerTops.length > 1 &&
    !allFilled &&
    leaderOverlapProgress < 0.12;

  return (
    <section ref={sectionRef} className={cn('px-6 max-w-2xl mx-auto', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] text-center mb-14">
          Программа дня
        </h2>
      </FadeIn>
      <FadeIn delay={0.14} distance={48} duration={1.2}>
        <div ref={timelineRef} className="relative ml-4 border-l border-charcoal/15 pl-8">
          {markerTops.length > 0 && (
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {markerTops.map((top, index) => (
                <div
                  key={`heart-${index}`}
                  className="absolute left-0 flex h-5 w-5 -translate-x-1/2 items-center justify-center text-red-600"
                  style={{ top }}
                >
                  <TimelineHeart fillProgress={fillProgresses[index]} />
                </div>
              ))}

              {showLeader && (
                <motion.div
                  className="absolute left-0 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center text-red-600"
                  style={{ top: leaderTop, opacity: 1 - leaderOverlapProgress * 0.85 }}
                  layout={false}
                >
                  <FilledHeart className="h-5 w-5" />
                </motion.div>
              )}
            </div>
          )}

          <div className="space-y-12">
            {content.program.map((item, index) => (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="relative"
              >
                <p className="invite-label mb-2 [writing-mode:vertical-rl] rotate-180 absolute -left-16 top-0 hidden sm:block">
                  {item.time}
                </p>
                <p className="invite-label mb-2 sm:hidden">{item.time}</p>
                <h3 className="invite-title text-2xl md:text-3xl mb-2">{item.title}</h3>
                {item.description && (
                  <p className="invite-body text-sm md:text-base">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
