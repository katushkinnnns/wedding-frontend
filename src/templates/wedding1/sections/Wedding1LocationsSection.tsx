import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { Wedding1MapButton } from '@/templates/wedding1/components/Wedding1MapButton';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1TornEdge } from '@/templates/wedding1/components/Wedding1TornEdge';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1LocationsSectionProps = {
  content: SiteContent;
};

type LocationBlockProps = {
  title: string;
  address: string;
  mapUrl: string;
  imageUrl?: string;
};

const LocationBlock = ({ title, address, mapUrl, imageUrl }: LocationBlockProps) => (
  <div className="text-center">
    <h3 className="font-w1-heading text-4xl text-black">{title}</h3>
    <p className="mx-auto mt-3 max-w-[370px] font-w1-heading text-2xl leading-[1.55] text-black/60">
      {address}
    </p>
    <div className="mt-6 flex justify-center">
      <Wedding1MapButton href={mapUrl} />
    </div>
    {imageUrl && (
      <div className="mt-8 overflow-hidden rounded-[30px]">
        <img
          src={imageUrl}
          alt={title}
          className="h-[232px] w-full object-cover"
          loading="lazy"
        />
      </div>
    )}
  </div>
);

export const Wedding1LocationsSection = ({ content }: Wedding1LocationsSectionProps) => {
  const layout = content.classicLayout;
  const venueImage = resolveMediaUrl(content.venue.imageUrl);

  return (
    <section className="bg-white">
      <Wedding1TornEdge position="top" />
      <div className={cn(W1_CONTAINER, 'px-6 py-16')}>
        <FadeIn>
          <Wedding1SectionTitle className="mb-14">
            {layout.locationLabel}
          </Wedding1SectionTitle>
        </FadeIn>

        <div className="space-y-16">
          <FadeIn delay={0.08}>
            <LocationBlock
              title={layout.locationOneTitle}
              address={layout.locationOneAddress}
              mapUrl={layout.locationOneMapUrl}
              imageUrl={venueImage || undefined}
            />
          </FadeIn>

          <FadeIn delay={0.16}>
            <LocationBlock
              title={layout.locationTwoTitle}
              address={layout.locationTwoAddress}
              mapUrl={layout.locationTwoMapUrl}
              imageUrl={venueImage || undefined}
            />
          </FadeIn>
        </div>
      </div>

      <div className="relative mx-auto max-w-[600px] overflow-hidden">
        <div
          className="relative flex min-h-[280px] items-center justify-center bg-cover bg-center px-8 py-16 text-center"
          style={{
            backgroundImage: venueImage
              ? `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url(${venueImage})`
              : 'linear-gradient(135deg, #6e92ca 0%, #79a6db 50%, #e5ebf2 100%)',
          }}
        >
          <p className="font-w1-body text-[clamp(1.5rem,4vw,2.5rem)] leading-snug text-white">
            {layout.quoteText}
          </p>
        </div>
        <Wedding1TornEdge position="top" className="absolute left-0 right-0 top-0" />
        <Wedding1TornEdge position="bottom" className="absolute bottom-0 left-0 right-0" />
      </div>
    </section>
  );
};
