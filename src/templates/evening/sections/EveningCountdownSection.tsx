import { useEffect, useState } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

const pad = (value: number) => String(value).padStart(2, '0');

const LEGACY_COUNTDOWN_TITLE = 'До торжества';
const DEFAULT_COUNTDOWN_TITLE = 'ДО СВАДЬБЫ ОСТАЛОСЬ';

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

/** one / few (2–4) / many */
const pluralRu = (value: number, one: string, few: string, many: string) => {
  const abs = Math.abs(value) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
};

const labelDays = (value: number) => pluralRu(value, 'день', 'дня', 'дней');
const labelHours = (value: number) => pluralRu(value, 'час', 'часа', 'часов');
const labelMinutes = (value: number) => pluralRu(value, 'минута', 'минуты', 'минут');
const labelSeconds = (value: number) => pluralRu(value, 'секунда', 'секунды', 'секунд');

type EveningCountdownSectionProps = {
  content: SiteContent;
};

type TimeUnit = {
  id: string;
  label: string;
  display: string;
};

const resolveCountdownTitle = (title: string) => {
  if (!title || title === LEGACY_COUNTDOWN_TITLE) return DEFAULT_COUNTDOWN_TITLE;
  return title.toUpperCase();
};

const HeartValue = ({ value, label }: { value: string; label: string }) => (
  <div className="flex min-w-0 flex-col items-center">
    <div
      className="relative h-[clamp(3.25rem,14vw,5rem)] w-[clamp(3.25rem,14vw,5rem)]"
      aria-label={`${value} ${label}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="absolute inset-0 h-full w-full text-[#c45a6a]"
        fill="currentColor"
      >
        <path d={HEART_PATH} />
      </svg>
      <span
        className={cn(
          'absolute left-1/2 top-[44%] z-10 -translate-x-1/2 -translate-y-1/2 font-eve-display font-semibold tabular-nums leading-none tracking-tight text-[#fff6ea]',
          value.length > 2
            ? 'text-[clamp(0.85rem,3.4vw,1.35rem)]'
            : 'text-[clamp(1.05rem,4.4vw,1.7rem)]',
        )}
      >
        {value}
      </span>
    </div>
    <span className="mt-2 max-w-full px-0.5 text-center font-eve-body text-[0.55rem] uppercase leading-tight tracking-[0.08em] text-[#fff6ea] sm:text-[0.62rem] sm:tracking-[0.22em]">
      {label}
    </span>
  </div>
);

export const EveningCountdownSection = ({ content }: EveningCountdownSectionProps) => {
  const target = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());
  const title = resolveCountdownTitle(content.classicLayout.countdownTitle);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const units: TimeUnit[] = [
    { id: 'days', label: labelDays(days), display: String(days) },
    { id: 'hours', label: labelHours(hours), display: pad(hours) },
    { id: 'minutes', label: labelMinutes(minutes), display: pad(minutes) },
    { id: 'seconds', label: labelSeconds(seconds), display: pad(seconds) },
  ];

  return (
    <EveningRedSection tornTop tornBottom="convex">
      <div className={cn(EVE_CONTAINER, 'px-4 pb-14 pt-10 text-center sm:px-6 sm:pb-16 sm:pt-12')}>
        <h2 className="px-1 text-balance font-eve-display text-[clamp(1.15rem,5vw,2.35rem)] uppercase leading-[1.15] tracking-wide text-[#fff6ea]">
          {title}
        </h2>

        <div
          className="mx-auto mt-10 grid max-w-[440px] grid-cols-4 gap-1 sm:mt-12 sm:gap-3"
          role="timer"
          aria-live="polite"
          aria-label={`${days} ${labelDays(days)}, ${hours} ${labelHours(hours)}, ${minutes} ${labelMinutes(minutes)}, ${seconds} ${labelSeconds(seconds)}`}
        >
          {units.map(({ id, label, display }) => (
            <HeartValue key={id} value={display} label={label} />
          ))}
        </div>
      </div>
    </EveningRedSection>
  );
};
