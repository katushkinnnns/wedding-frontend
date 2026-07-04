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
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const buildIcs = (content: SiteContent): string => {
  const date = new Date(content.weddingDate);
  const end = new Date(date.getTime() + 6 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(date)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Свадьба — ${content.coupleNames}`,
    `LOCATION:${content.venue.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
};

export const CalendarSection = ({ content }: { content: SiteContent }) => {
  const weddingDate = new Date(content.weddingDate);
  const monthStart = startOfMonth(weddingDate);
  const monthEnd = endOfMonth(weddingDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPadding = (getDay(monthStart) + 6) % 7;

  const handleDownloadIcs = () => {
    const blob = new Blob([buildIcs(content)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="px-6 py-20 max-w-md mx-auto">
      <FadeIn>
        <h2 className="font-heading text-3xl text-center mb-10">Сохраните дату</h2>
        <p className="text-center text-brown mb-8 capitalize">
          {format(weddingDate, 'LLLL yyyy', { locale: ru })}
        </p>
        <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-brown/60 py-2">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {Array.from({ length: startPadding }).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}
          {days.map((day) => {
            const isWedding = isSameDay(day, weddingDate);
            return (
              <div
                key={day.toISOString()}
                className={cn(
                  'aspect-square flex items-center justify-center rounded-full text-sm',
                  isWedding && 'bg-brown text-cream font-semibold scale-110'
                )}
              >
                {format(day, 'd')}
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" onClick={handleDownloadIcs}>
            Добавить в календарь
          </Button>
        </div>
      </FadeIn>
    </section>
  );
};
