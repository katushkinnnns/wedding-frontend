import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const DRESS_COLOR_SLOTS = 6;

const DEFAULT_DRESS_COLORS = [
  '#7A5C45',
  '#5A7FA8',
  '#6B916F',
  '#D9B84A',
  '#E5B8B0',
  '#6E2A3A',
];

export const DressCodeSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const colors = content.dressCode.colors?.length
    ? [...content.dressCode.colors]
    : [...DEFAULT_DRESS_COLORS];
  const images = (content.dressCode.images || []).filter(Boolean);

  while (colors.length < DRESS_COLOR_SLOTS) {
    colors.push(DEFAULT_DRESS_COLORS[colors.length] || '#FFFFFF');
  }

  return (
    <section className={cn('px-6 max-w-xl mx-auto text-center', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] mb-8">Дресс-код</h2>
      </FadeIn>
      {content.dressCode.text && (
        <FadeIn delay={0.12} distance={48}>
          <p className="invite-body mb-10 text-base md:text-lg">{content.dressCode.text}</p>
        </FadeIn>
      )}
      <FadeIn delay={0.2} distance={48} duration={1.2}>
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2.5 md:gap-3">
          {colors.slice(0, DRESS_COLOR_SLOTS).map((color, index) => (
            <div
              key={`${color}-${index}`}
              className="h-11 w-full border border-charcoal/10 md:h-[3.1rem]"
              style={{ backgroundColor: color }}
              aria-hidden
            />
          ))}
        </div>

        {images.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {images.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="overflow-hidden border border-charcoal/10 aspect-[4/5] bg-charcoal/5"
              >
                <img
                  src={resolveMediaUrl(image)}
                  alt={`Дресс-код ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </FadeIn>
    </section>
  );
};
