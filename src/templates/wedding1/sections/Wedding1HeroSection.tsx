import { useMemo, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  getDay,
} from 'date-fns';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1TornEdge } from '@/templates/wedding1/components/Wedding1TornEdge';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

type Wedding1HeroSectionProps = {
  content: SiteContent;
  isOpen: boolean;
  onOpen: () => void;
};

const parseInitials = (coupleNames: string) => {
  const words = coupleNames
    .split(/[\s/&,-]+/)
    .map((word) => word.trim())
    .filter(Boolean);
  if (words.length >= 2) {
    return { top: words[0][0]?.toUpperCase() || '', bottom: words[1][0]?.toUpperCase() || '' };
  }
  const compact = coupleNames.replace(/\s+/g, '');
  return { top: compact[0]?.toUpperCase() || '', bottom: compact[1]?.toUpperCase() || '' };
};

const formatWeddingDateLabel = (iso: string) => {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${day} / ${month} / ${year}`;
};

const Wedding1Calendar = ({ content }: { content: SiteContent }) => {
  const weddingDate = new Date(content.weddingDate);
  const monthStart = startOfMonth(weddingDate);
  const monthEnd = endOfMonth(weddingDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPadding = (getDay(monthStart) + 6) % 7;

  return (
    <div className="mx-auto w-full max-w-[380px] -rotate-1 rounded-[20px] bg-white/40 p-4 shadow-sm">
      <div className="mb-3 grid grid-cols-7 gap-1 text-center font-w1-body text-xs text-w1-accent">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1 opacity-80">
            {day}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-w1-body text-sm text-black">
        {Array.from({ length: startPadding }).map((_, index) => (
          <div key={`pad-${index}`} />
        ))}
        {days.map((day) => {
          const isWedding = isSameDay(day, weddingDate);
          return (
            <div
              key={day.toISOString()}
              className={cn(
                'flex aspect-square items-center justify-center rounded-full',
                isWedding && 'bg-w1-accent text-white font-semibold'
              )}
            >
              {format(day, 'd')}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Wedding1OpenScreen = ({
  content,
  onOpen,
}: {
  content: SiteContent;
  onOpen: () => void;
}) => {
  const heroSrc = resolveMediaUrl(content.polaroid.imageUrl);
  const initials = useMemo(() => parseInitials(content.coupleNames), [content.coupleNames]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[240] flex items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-label="Экран открытия приглашения"
    >
      <button
        type="button"
        onClick={onOpen}
        onKeyDown={handleKeyDown}
        className="relative flex h-full w-full max-w-[600px] flex-col overflow-hidden bg-w1-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-w1-accent"
        aria-label="Нажмите, чтобы открыть приглашение"
        tabIndex={0}
      >
        <div className="relative flex min-h-[55vh] flex-1">
          {heroSrc ? (
            <>
              <img
                src={heroSrc}
                alt=""
                className="absolute inset-y-0 left-0 w-[58%] object-cover"
                loading="eager"
              />
              <img
                src={heroSrc}
                alt=""
                className="absolute inset-y-0 right-0 w-[58%] object-cover"
                loading="eager"
              />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-w1-sky via-white to-w1-accent/20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-w1-sky/90 via-transparent to-white/20" />
          <div className="relative z-10 m-auto flex flex-col items-center px-6 text-center">
            <p className="font-w1-heading text-sm uppercase tracking-[0.35em] text-black/80">
              Приглашение
            </p>
            <p className="mt-2 font-w1-heading text-2xl uppercase leading-tight text-black">
              на свадьбу
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <span className="font-w1-heading text-6xl text-w1-accent">{initials.top}</span>
              <span className="h-16 w-px bg-w1-accent/60" aria-hidden />
              <span className="font-w1-heading text-6xl text-w1-accent">{initials.bottom}</span>
            </div>
            <p className="mt-10 max-w-[120px] font-w1-body text-sm leading-snug text-black/70">
              нажмите, чтобы открыть
            </p>
          </div>
        </div>
        <Wedding1TornEdge position="bottom" />
      </button>
    </motion.div>
  );
};

export const Wedding1HeroSection = ({ content, isOpen, onOpen }: Wedding1HeroSectionProps) => {
  const heroSrc = resolveMediaUrl(content.polaroid.imageUrl);
  const invitationTitle = content.classicLayout.invitationTitle;
  const invitationParagraphs =
    content.invitationText.length > 0
      ? content.invitationText
      : [
          'Спешим сообщить радостную новость — мы женимся! В этот день мы очень хотим оказаться в окружении самых близких и дорогих для нас людей.',
        ];

  if (!isOpen) {
    return <Wedding1OpenScreen content={content} onOpen={onOpen} />;
  }

  return (
    <section className="bg-w1-sky">
      <div className={cn(W1_CONTAINER, 'relative px-6 pb-16 pt-12')}>
        <FadeIn>
          <Wedding1SectionTitle className="mb-10">{invitationTitle}</Wedding1SectionTitle>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mx-auto mb-10 max-w-[519px] rounded-[25px] bg-white px-8 py-10 text-center">
            {invitationParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-w1-body text-lg font-light leading-[2rem] text-black"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </FadeIn>

        {heroSrc && (
          <FadeIn delay={0.15} className="absolute right-4 top-[55%] hidden w-[42%] max-w-[200px] rotate-6 sm:block">
            <img
              src={heroSrc}
              alt="Фото пары"
              className="w-full rounded-md object-cover shadow-md"
              loading="lazy"
            />
          </FadeIn>
        )}
      </div>

      <div className={cn(W1_CONTAINER, 'relative px-6 pb-20 pt-4')}>
        <FadeIn>
          <Wedding1SectionTitle accent className="mb-10">
            {content.classicLayout.waitingLabel}
          </Wedding1SectionTitle>
        </FadeIn>

        <FadeIn delay={0.12}>
          <Wedding1Calendar content={content} />
        </FadeIn>

        <FadeIn delay={0.18}>
          <p className="mt-10 text-center font-w1-body text-[clamp(1.75rem,5vw,2.7rem)] text-w1-accent">
            {formatWeddingDateLabel(content.weddingDate)}
          </p>
        </FadeIn>
      </div>

      <Wedding1TornEdge position="bottom" />
    </section>
  );
};
