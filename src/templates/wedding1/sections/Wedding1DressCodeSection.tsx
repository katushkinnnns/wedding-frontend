import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1TornEdge } from '@/templates/wedding1/components/Wedding1TornEdge';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const DEFAULT_COLORS = ['#d4c4b0', '#b8a088', '#8b7355', '#c9b8a8', '#a89078', '#6e5a48'];

type Wedding1DressCodeSectionProps = {
  content: SiteContent;
};

export const Wedding1DressCodeSection = ({ content }: Wedding1DressCodeSectionProps) => {
  const colors = content.dressCode.colors?.length
    ? content.dressCode.colors.slice(0, 6)
    : DEFAULT_COLORS;
  const dressImage = resolveMediaUrl(content.dressCode.images?.[0]);
  const text =
    content.dressCode.text ||
    'Мы очень ждём и с удовольствием готовимся к нашему незабываемому дню! Поддержите нас вашими улыбками и объятиями, а также красивыми нарядами в палитре торжества.';

  while (colors.length < 6) {
    colors.push(DEFAULT_COLORS[colors.length] || '#d4c4b0');
  }

  return (
    <section className="relative bg-w1-sky">
      <Wedding1TornEdge position="top" />
      <div className={cn(W1_CONTAINER, 'relative px-6 py-16')}>
        {dressImage && (
          <FadeIn className="pointer-events-none absolute -right-2 top-24 hidden w-[42%] max-w-[180px] sm:block">
            <img
              src={dressImage}
              alt="Пример образа"
              className="h-auto w-full rotate-3 rounded-md object-cover shadow-lg"
              loading="lazy"
            />
          </FadeIn>
        )}

        <FadeIn>
          <Wedding1SectionTitle className="mb-12">дресс-код</Wedding1SectionTitle>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mx-auto grid max-w-[320px] grid-cols-3 gap-3">
            {colors.map((color, index) => (
              <div
                key={`${color}-${index}`}
                className="aspect-square rounded-sm border border-black/10"
                style={{ backgroundColor: color }}
                aria-hidden
              />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <p className="mx-auto mt-12 max-w-[460px] text-center font-w1-heading text-2xl leading-[1.55] text-black/80">
            {text}
          </p>
        </FadeIn>
      </div>
      <Wedding1TornEdge position="bottom" />
    </section>
  );
};
