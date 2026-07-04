import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';

export const ProgramSection = ({ content }: { content: SiteContent }) => (
  <section className="px-6 py-20 max-w-2xl mx-auto">
    <FadeIn>
      <h2 className="font-heading text-3xl text-center mb-14">Программа дня</h2>
      <div className="relative border-l border-brown/20 ml-4 pl-8 space-y-10">
        {content.program.map((item, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[2.4rem] top-1 h-3 w-3 rounded-full bg-brown" />
            <p className="text-sm uppercase tracking-widest text-brown mb-1">{item.time}</p>
            <h3 className="font-heading text-xl mb-1">{item.title}</h3>
            {item.description && <p className="text-charcoal/70">{item.description}</p>}
          </div>
        ))}
      </div>
    </FadeIn>
  </section>
);
