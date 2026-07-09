import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const VenueSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const { venue } = content;
  const imageUrl = resolveMediaUrl(venue.imageUrl);
  const mapUrl =
    venue.mapUrl ||
    `https://yandex.ru/maps/?pt=${venue.lng},${venue.lat}&z=16&l=map`;

  return (
    <section className={cn('px-6 max-w-3xl mx-auto', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] text-center mb-8">
          Место проведения
        </h2>
      </FadeIn>
      <FadeIn delay={0.12} distance={48} duration={1.2}>
        <div className="text-center mb-8">
          <h3 className="invite-title text-2xl md:text-3xl mb-2">{venue.name}</h3>
          <p className="invite-body">{venue.address}</p>
        </div>

        {imageUrl ? (
          <div className="mb-8 overflow-hidden rounded-sm border border-charcoal/10 aspect-video">
            <img src={imageUrl} alt={venue.name} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="mb-8 flex aspect-video items-center justify-center rounded-sm border border-charcoal/10 bg-charcoal/5 invite-body">
            Фото места
          </div>
        )}

        <div className="text-center">
          <Button variant="outline" asChild className="invite-ui uppercase tracking-[0.2em] text-xs">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              Посмотреть на карте
            </a>
          </Button>
        </div>
      </FadeIn>
    </section>
  );
};
