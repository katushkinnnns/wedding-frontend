import { useRef } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { Wedding1ProgramItem } from '@/templates/wedding1/components/Wedding1ProgramItem';
import { Wedding1ProgramWave } from '@/templates/wedding1/components/Wedding1ProgramWave';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1SkySection } from '@/templates/wedding1/components/Wedding1SkySection';
import { W1_CONTAINER, resolveWedding1TimingLabel } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1TimingSectionProps = {
  content: SiteContent;
};

const defaultWedding1Program = (): SiteContent['program'] => [
  { time: '13:00', title: 'РЕГИСТРАЦИЯ' },
  { time: '15:00', title: 'фуршет' },
  { time: '15:30', title: 'начало банкета' },
  { time: '22:00', title: 'завершение вечера' },
  { time: '23:00', title: 'конец вечера' },
];

export const Wedding1TimingSection = ({ content }: Wedding1TimingSectionProps) => {
  const program = content.program.length > 0 ? content.program : defaultWedding1Program();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const aligns = program.map((_, index) => (index % 2 === 0 ? 'left' : 'right')) as Array<
    'left' | 'right'
  >;

  return (
    <Wedding1SkySection waveTop>
      <div className={cn(W1_CONTAINER, 'px-6 py-16')}>
        <Wedding1SectionTitle accent ornament className="mb-14">
          {resolveWedding1TimingLabel(content.classicLayout.timingLabel)}
        </Wedding1SectionTitle>

        <div ref={containerRef} className="relative mx-auto max-w-[520px]">
          <Wedding1ProgramWave
            containerRef={containerRef}
            itemRefs={itemRefs}
            aligns={aligns}
          />

          <div className="relative space-y-8 sm:space-y-12">
            {program.map((item, index) => (
              <Wedding1ProgramItem
                key={`${item.time}-${item.title}-${index}`}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                time={item.time}
                title={item.title}
                description={item.description}
                align={aligns[index]}
                delay={index * 0.07}
              />
            ))}
          </div>
        </div>
      </div>
    </Wedding1SkySection>
  );
};
