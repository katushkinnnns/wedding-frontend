import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { Wedding1MapButton } from '@/templates/wedding1/components/Wedding1MapButton';
import { Wedding1StaggerIn } from '@/templates/wedding1/components/Wedding1StaggerIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1WhiteSection } from '@/templates/wedding1/components/Wedding1WhiteSection';
import { W1_CONTAINER, resolveWedding1LocationLabel } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1LocationsSectionProps = {
  content: SiteContent;
};

type LocationBlockProps = {
  label: string;
  address: string;
  mapUrl: string;
  imageUrl?: string;
};

const LocationBlock = ({ label, address, mapUrl, imageUrl }: LocationBlockProps) => (
  <div className="w1-luxury-card mx-auto max-w-[420px] px-6 py-8 text-center">
    <div className="mx-auto mb-6 flex size-[120px] items-center justify-center overflow-hidden rounded-[22px] border border-w1-accent/15 bg-white shadow-[0_6px_18px_rgba(110,146,202,0.1)]">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          aria-hidden
          className="size-full object-cover"
          loading="lazy"
        />
      ) : (
        <span className="px-3 font-w1-body text-xs leading-snug text-black/30">ваше фото</span>
      )}
    </div>

    <h3 className="font-w1-heading text-3xl uppercase tracking-wide text-black">{label}</h3>
    <p className="mx-auto mt-4 max-w-[370px] font-w1-heading text-2xl leading-[1.55] text-black/65">
      {address}
    </p>
    <div className="mt-6 flex justify-center">
      <Wedding1MapButton href={mapUrl} />
    </div>
  </div>
);

export const Wedding1LocationsSection = ({ content }: Wedding1LocationsSectionProps) => {
  const layout = content.classicLayout;
  const locationOneImage = resolveMediaUrl(layout.locationOneImageUrl);
  const locationTwoImage = resolveMediaUrl(layout.locationTwoImageUrl);

  return (
    <Wedding1WhiteSection overlapTop waveBottom>
      <div className={cn(W1_CONTAINER, 'px-6 py-16')}>
        <Wedding1SectionTitle ornament className="mb-14">
          {resolveWedding1LocationLabel(layout.locationLabel)}
        </Wedding1SectionTitle>

        <div className="space-y-16">
          <Wedding1StaggerIn delay={0.08}>
            <LocationBlock
              label={layout.locationOneTitle}
              address={layout.locationOneAddress}
              mapUrl={layout.locationOneMapUrl}
              imageUrl={locationOneImage || undefined}
            />
          </Wedding1StaggerIn>

          <Wedding1StaggerIn delay={0.16}>
            <LocationBlock
              label={layout.locationTwoTitle}
              address={layout.locationTwoAddress}
              mapUrl={layout.locationTwoMapUrl}
              imageUrl={locationTwoImage || undefined}
            />
          </Wedding1StaggerIn>
        </div>
      </div>
    </Wedding1WhiteSection>
  );
};
