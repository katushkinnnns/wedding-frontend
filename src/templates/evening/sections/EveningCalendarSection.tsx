import { motion } from 'framer-motion';
import { addDays, format } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { SiteContent } from '@/lib/schemas';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EveningCallaDecor } from '@/templates/evening/components/EveningCallaDecor';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningCalendarSectionProps = {
  content: SiteContent;
};

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

const formatMonthUpper = (date: Date) =>
  format(date, 'LLLL', { locale: ru }).toUpperCase();

const formatWeekdayUpper = (date: Date) =>
  format(date, 'EEEE', { locale: ru }).toUpperCase();

const SideDay = ({
  day,
  animate,
  delay,
}: {
  day: string;
  animate: boolean;
  delay: number;
}) => (
  <motion.span
    className="font-eve-display text-[clamp(1.5rem,6vw,2.75rem)] font-semibold tabular-nums leading-none text-[#fff6ea]/45"
    initial={animate ? { opacity: 0, y: 12 } : false}
    whileInView={animate ? { opacity: 1, y: 0 } : undefined}
    viewport={{ once: true }}
    transition={{ duration: 0.75, delay, ease: [0.22, 0.61, 0.36, 1] }}
  >
    {day}
  </motion.span>
);

const HeartWeddingDay = ({
  day,
  animate,
  pulse,
}: {
  day: string;
  animate: boolean;
  pulse: boolean;
}) => (
  <motion.div
    className="relative h-[clamp(6.25rem,30vw,9.5rem)] w-[clamp(6.25rem,30vw,9.5rem)]"
    initial={animate ? { opacity: 0, scale: 0.86 } : false}
    whileInView={animate ? { opacity: 1, scale: 1 } : undefined}
    viewport={{ once: true }}
    transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 0.61, 0.36, 1] }}
    aria-label={`День свадьбы ${day}`}
  >
    <div
      aria-hidden
      className="pointer-events-none absolute inset-[-22%] rounded-full bg-[radial-gradient(circle,rgba(138,26,46,0.55)_0%,rgba(232,201,160,0.12)_42%,transparent_70%)]"
    />

    <div
      className={cn(
        'eve-calendar-heart absolute inset-0',
        pulse && 'eve-calendar-heart--pulse'
      )}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="absolute inset-0 h-full w-full text-eve-red"
        fill="currentColor"
      >
        <path d={HEART_PATH} />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="absolute inset-[7%] h-[86%] w-[86%] text-[#e8c9a0]/60"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.55"
      >
        <path d={HEART_PATH} />
      </svg>

      <span className="absolute left-1/2 top-[44%] z-10 -translate-x-1/2 -translate-y-1/2 font-eve-display text-[clamp(2.4rem,11vw,4.15rem)] font-semibold leading-none tracking-tight text-[#fff6ea] drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]">
        {day}
      </span>
    </div>
  </motion.div>
);

const FocusedDateBlock = ({
  weddingDate,
  animate,
}: {
  weddingDate: Date;
  animate: boolean;
}) => {
  const prevDay = format(addDays(weddingDate, -1), 'd');
  const weddingDay = format(weddingDate, 'd');
  const nextDay = format(addDays(weddingDate, 1), 'd');

  return (
    <motion.div
      className="relative mx-auto flex w-full max-w-[480px] flex-col items-center overflow-hidden px-4 py-10 text-center sm:px-8 sm:py-14"
      initial={animate ? { opacity: 0, y: 16 } : false}
      whileInView={animate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <p className="font-eve-body text-[clamp(1.2rem,5vw,1.85rem)] font-semibold uppercase tracking-[0.16em] text-[#fff6ea] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:tracking-[0.28em]">
        {formatMonthUpper(weddingDate)}
      </p>

      <p className="mt-2 max-w-full px-1 font-eve-display text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#fff6ea]/75 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:text-[0.72rem] sm:tracking-[0.4em]">
        {formatWeekdayUpper(weddingDate)}
      </p>

      <div className="mt-2.5 flex w-full items-center justify-center gap-3 sm:gap-8">
        <SideDay day={prevDay} animate={animate} delay={0.05} />
        <HeartWeddingDay day={weddingDay} animate={animate} pulse={animate} />
        <SideDay day={nextDay} animate={animate} delay={0.2} />
      </div>

      <p className="mt-6 font-eve-display text-[0.9rem] font-semibold tracking-[0.2em] text-[#fff6ea] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] sm:mt-7 sm:tracking-[0.28em]">
        {format(weddingDate, 'yyyy')}
      </p>
    </motion.div>
  );
};

export const EveningCalendarSection = ({ content }: EveningCalendarSectionProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const animate = !prefersReducedMotion;
  const weddingDate = new Date(content.weddingDate);

  return (
    <EveningBlackSection tornTop tornBottom="concave" backgroundImage={EVE_ASSETS.calendarSky}>
      <div className={cn(EVE_CONTAINER, 'relative px-0 py-12')}>
        <FocusedDateBlock weddingDate={weddingDate} animate={animate} />
      </div>

      <EveningCallaDecor src={EVE_ASSETS.callaLilies} side="left" className="bottom-20 sm:bottom-24" />
    </EveningBlackSection>
  );
};
