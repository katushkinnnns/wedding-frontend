import { useEffect, useState } from 'react';
import { differenceInSeconds } from 'date-fns';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';

const pad = (n: number) => String(n).padStart(2, '0');

export const CountdownSection = ({ content }: { content: SiteContent }) => {
  const target = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, differenceInSeconds(target, now));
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
    <section className="px-6 py-20 bg-white/40">
      <FadeIn className="max-w-3xl mx-auto text-center">
        <h2 className="font-heading text-3xl mb-12">До торжества</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {units.map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="font-heading text-4xl md:text-5xl text-brown tabular-nums">
                {pad(value)}
              </span>
              <span className="mt-2 text-sm uppercase tracking-widest text-charcoal/60">{label}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};
