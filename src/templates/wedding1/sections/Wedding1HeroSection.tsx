import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  getDay,
} from 'date-fns';
import { ru } from 'date-fns/locale';
import type { SiteContent } from '@/lib/schemas';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1SkySection } from '@/templates/wedding1/components/Wedding1SkySection';
import { Wedding1WhiteSection } from '@/templates/wedding1/components/Wedding1WhiteSection';
import { Wedding1LettersPanel } from '@/templates/wedding1/components/Wedding1LettersPanel';
import { Wedding1ButterflyCorridor } from '@/templates/wedding1/components/Wedding1ButterflyCorridor';
import { Wedding1PhotoSection } from '@/templates/wedding1/sections/Wedding1PhotoSection';
import { W1_CONTAINER, defaultWedding1InvitationText } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

type Wedding1HeroSectionProps = {
  content: SiteContent;
  isPhotoEngaged: boolean;
};

const CALENDAR_MONTH_CLASS =
  'text-center font-invite-script text-[clamp(2rem,7vw,2.75rem)] font-normal leading-none text-black';

const CALENDAR_YEAR_CLASS =
  'text-center font-invite-script text-[clamp(2rem,7vw,2.75rem)] font-bold leading-none text-black';

const formatWeddingYearLabel = (iso: string) => String(new Date(iso).getFullYear());

const formatMonthLabel = (date: Date) => {
  const month = format(date, 'LLLL', { locale: ru });
  return month.charAt(0).toUpperCase() + month.slice(1);
};

const Wedding1HeartDay = ({ day, pulse }: { day: string; pulse: boolean }) => (
  <div className="relative flex aspect-square items-center justify-center">
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(
        'w1-calendar-heart absolute h-[2.35rem] w-[2.35rem] text-white',
        pulse && 'w1-calendar-heart--active'
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={HEART_PATH} />
    </svg>
    <span className="relative z-10 font-bold">{day}</span>
  </div>
);

export const Wedding1Calendar = ({ content }: { content: SiteContent }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    threshold: 0.35,
    triggerOnce: false,
    rootMargin: '-8% 0px',
  });
  const shouldPulseHeart = inView && !prefersReducedMotion;
  const weddingDate = new Date(content.weddingDate);
  const monthStart = startOfMonth(weddingDate);
  const monthEnd = endOfMonth(weddingDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPadding = (getDay(monthStart) + 6) % 7;

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[20px] shadow-sm"
    >
      <Wedding1LettersPanel className="rounded-[20px] px-4 py-5">
        <p className={cn('mb-4', CALENDAR_MONTH_CLASS)}>{formatMonthLabel(weddingDate)}</p>
        <div className="mb-3 grid grid-cols-7 gap-1 text-center font-w1-body text-xs text-w1-accent">
          {WEEKDAYS.map((day) => (
            <span key={day} className="py-1 opacity-80">
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center font-w1-body text-sm font-normal text-black">
          {Array.from({ length: startPadding }).map((_, index) => (
            <div key={`pad-${index}`} />
          ))}
          {days.map((day) => {
            const isWedding = isSameDay(day, weddingDate);
            const dayNumber = format(day, 'd');

            if (isWedding) {
              return (
                <div key={day.toISOString()}>
                  <Wedding1HeartDay day={dayNumber} pulse={shouldPulseHeart} />
                </div>
              );
            }

            return (
              <div
                key={day.toISOString()}
                className="flex aspect-square items-center justify-center"
              >
                {dayNumber}
              </div>
            );
          })}
        </div>
      </Wedding1LettersPanel>
    </div>
  );
};

export const Wedding1HeroSection = ({ content, isPhotoEngaged }: Wedding1HeroSectionProps) => {
  const invitationTitle = content.classicLayout.invitationTitle;
  const invitationParagraphs =
    content.invitationText.length > 0
      ? content.invitationText
      : [...defaultWedding1InvitationText];
  const waitingCorridorRef = useRef<HTMLDivElement>(null);

  return (
    <section>
      <Wedding1SkySection showGarlandBottom>
        <Wedding1PhotoSection content={content} isEngaged={isPhotoEngaged} />
      </Wedding1SkySection>

      <Wedding1WhiteSection>
        <div className={cn(W1_CONTAINER, 'px-6 pb-0 pt-16')}>
          <h2 className="relative z-10 mb-10 text-center font-w1-heading text-[clamp(2.5rem,8vw,3.75rem)] uppercase leading-[1.3] text-w1-accent">
            {invitationTitle}
          </h2>

          <Wedding1LettersPanel className="relative z-10 mx-auto max-w-[519px] rounded-[25px] px-8 py-10 text-center">
            {invitationParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-w1-body text-[18.4px] font-light leading-[37px] text-black"
              >
                {paragraph}
              </p>
            ))}
          </Wedding1LettersPanel>
        </div>
      </Wedding1WhiteSection>

      <div className={cn(W1_CONTAINER, 'bg-white px-6 py-8')}>
        <Wedding1ButterflyCorridor corridorRef={waitingCorridorRef} />
      </div>

      <Wedding1WhiteSection waveBottom>
        <div className={cn(W1_CONTAINER, 'px-6 pb-16 pt-0')}>
          <Wedding1SectionTitle accent className="relative z-10 mb-10">
            {content.classicLayout.waitingLabel}
          </Wedding1SectionTitle>

          <div className="relative z-10">
            <Wedding1Calendar content={content} />
          </div>

          <p className={cn('relative z-10 mt-10', CALENDAR_YEAR_CLASS)}>
            {formatWeddingYearLabel(content.weddingDate)}
          </p>
        </div>
      </Wedding1WhiteSection>
    </section>
  );
};
