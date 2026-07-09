import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  getDay,
} from 'date-fns';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const PulsingHeartDay = ({ day }: { day: string }) => (
  <div className="relative flex aspect-square items-center justify-center">
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="calendar-heart absolute h-[2.35rem] w-[2.35rem] text-red-600 md:h-[2.65rem] md:w-[2.65rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
    <span className="invite-ui relative z-10 text-xs font-semibold text-charcoal md:text-sm">{day}</span>
  </div>
);

export const CalendarSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const weddingDate = new Date(content.weddingDate);
  const monthStart = startOfMonth(weddingDate);
  const monthEnd = endOfMonth(weddingDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPadding = (getDay(monthStart) + 6) % 7;

  return (
    <section className={cn('px-6 max-w-md mx-auto', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] text-center mb-8">
          Wedding Day
        </h2>
      </FadeIn>

      <FadeIn delay={0.12} distance={48} duration={1.2}>
        <div className="border border-charcoal/35 rounded-sm px-3 py-4 md:px-4 md:py-5">
          <div className="invite-ui mb-3 grid grid-cols-7 items-center text-[0.72rem] uppercase tracking-[0.16em] text-charcoal/80">
            <span className="col-span-3 text-left">{content.calendar.monthLabel}</span>
            <span className="col-span-4 text-right">{content.calendar.yearLabel}</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
            {WEEKDAYS.map((d) => (
              <div key={d} className="invite-label py-2 text-[0.6rem] opacity-60">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center invite-ui text-sm">
            {Array.from({ length: startPadding }).map((_, i) => (
              <div key={`pad-${i}`} />
            ))}
            {days.map((day) => {
              const isWedding = isSameDay(day, weddingDate);
              const dayNumber = format(day, 'd');

              if (isWedding) {
                return (
                  <div key={day.toISOString()}>
                    <PulsingHeartDay day={dayNumber} />
                  </div>
                );
              }

              return (
                <div
                  key={day.toISOString()}
                  className="aspect-square flex items-center justify-center rounded-full text-sm"
                >
                  {dayNumber}
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
