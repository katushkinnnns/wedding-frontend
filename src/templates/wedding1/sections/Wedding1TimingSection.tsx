import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1TimingSectionProps = {
  content: SiteContent;
};

const TIMING_ICONS = ['💍', '🥂', '🍽️', '🌙'] as const;

const TimingItem = ({
  time,
  title,
  icon,
  align,
  delay,
}: {
  time: string;
  title: string;
  icon: string;
  align: 'left' | 'right';
  delay: number;
}) => (
  <FadeIn delay={delay} className={cn('flex flex-col items-center', align === 'right' ? 'ml-auto mr-8' : 'ml-8 mr-auto')}>
    <div
      className="flex size-[120px] items-center justify-center rounded-full bg-w1-sky text-5xl shadow-sm"
      aria-hidden
    >
      {icon}
    </div>
    <p className="mt-4 font-w1-body text-[1.75rem] text-w1-accent">{time}</p>
    <p className="mt-1 font-w1-heading text-2xl uppercase text-black">{title}</p>
  </FadeIn>
);

export const Wedding1TimingSection = ({ content }: Wedding1TimingSectionProps) => {
  const program = content.program.length > 0
    ? content.program
    : [
        { time: '13:00', title: 'РЕГИСТРАЦИЯ' },
        { time: '15:00', title: 'фуршет' },
        { time: '15:30', title: 'начало банкета' },
        { time: '22:00', title: 'завершение вечера' },
      ];

  return (
    <section className="bg-white py-16">
      <div className={cn(W1_CONTAINER, 'px-6')}>
        <FadeIn>
          <Wedding1SectionTitle className="mb-16">
            {content.classicLayout.timingLabel}
          </Wedding1SectionTitle>
        </FadeIn>

        <div className="relative space-y-14 pb-8">
          {program.map((item, index) => (
            <TimingItem
              key={`${item.time}-${item.title}-${index}`}
              time={item.time}
              title={item.title}
              icon={TIMING_ICONS[index % TIMING_ICONS.length]}
              align={index % 2 === 0 ? 'left' : 'right'}
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
