import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';

export const DressCodeSection = ({ content }: { content: SiteContent }) => (
  <section className="px-6 py-20 max-w-2xl mx-auto text-center">
    <FadeIn>
      <h2 className="font-heading text-3xl mb-8">Дресс-код</h2>
      <p className="text-charcoal/80 mb-10 leading-relaxed">{content.dressCode.text}</p>
      <div className="flex justify-center gap-4 flex-wrap">
        {content.dressCode.colors.map((color) => (
          <div key={color} className="flex flex-col items-center gap-2">
            <div
              className="h-14 w-14 rounded-full border border-brown/20 shadow-sm"
              style={{ backgroundColor: color }}
              aria-label={`Цвет ${color}`}
            />
            <span className="text-xs text-charcoal/50 font-mono">{color}</span>
          </div>
        ))}
      </div>
    </FadeIn>
  </section>
);
