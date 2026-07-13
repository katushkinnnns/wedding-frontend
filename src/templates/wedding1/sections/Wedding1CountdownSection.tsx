import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { Wedding1WhiteSection } from '@/templates/wedding1/components/Wedding1WhiteSection';
import { Wedding1ButterflyCorridor } from '@/templates/wedding1/components/Wedding1ButterflyCorridor';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const pad = (value: number) => String(value).padStart(2, '0');

const LEGACY_COUNTDOWN_TITLE = 'До торжества';
const DEFAULT_COUNTDOWN_TITLE = 'До свадьбы осталось';

type Wedding1CountdownSectionProps = {
  content: SiteContent;
};

const resolveCountdownTitle = (title: string) => {
  if (!title || title === LEGACY_COUNTDOWN_TITLE) {
    return DEFAULT_COUNTDOWN_TITLE;
  }
  return title;
};

export const Wedding1CountdownSection = ({ content }: Wedding1CountdownSectionProps) => {
  const target = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());
  const title = resolveCountdownTitle(content.classicLayout.countdownTitle);
  const countdownCorridorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const units = [
    { label: 'Дней', value: days },
    { label: 'Часов', value: hours },
    { label: 'Минут', value: minutes },
    { label: 'Секунд', value: seconds },
  ];

  return (
    <Wedding1WhiteSection>
      <div className={cn(W1_CONTAINER, 'px-6 py-16')}>
        <h2 className="relative z-10 mb-0 text-center font-w1-heading text-[clamp(2.25rem,8vw,3.75rem)] uppercase leading-[1.15] tracking-wide text-black">
          {title}
        </h2>
        <Wedding1ButterflyCorridor corridorRef={countdownCorridorRef} className="my-1" />
        <div className="relative z-10 mx-auto grid max-w-[420px] grid-cols-4 gap-3 text-center sm:gap-4">
          {units.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-[16px] border-2 border-w1-button/90 bg-white px-2 py-4 shadow-[0_8px_22px_rgba(110,146,202,0.18)]"
            >
              <span className="block font-w1-heading text-[clamp(1.5rem,5vw,2.25rem)] tabular-nums leading-none text-w1-accent">
                {pad(value)}
              </span>
              <span className="mt-2 block font-w1-body text-[11px] uppercase tracking-wide text-black/60 sm:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Wedding1WhiteSection>
  );
};
