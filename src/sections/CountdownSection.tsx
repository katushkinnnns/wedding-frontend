import { useEffect, useState } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const pad = (n: number) => String(n).padStart(2, '0');

export const CountdownSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const target = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());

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
    <section className={cn('px-6', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5} className="max-w-3xl mx-auto text-center">
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] mb-12">До торжества</h2>
      </FadeIn>
      <FadeIn delay={0.12} distance={48} duration={1.2} className="max-w-3xl mx-auto text-center">
        <div className="grid grid-cols-4 gap-6">
          {units.map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="invite-ui text-5xl tabular-nums text-charcoal">
                {pad(value)}
              </span>
              <span className="invite-label mt-3">{label}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};
