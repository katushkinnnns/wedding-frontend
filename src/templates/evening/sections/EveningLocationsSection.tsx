import type { SiteContent } from '@/lib/schemas';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningMapButton } from '@/templates/evening/components/EveningMapButton';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EveningCallaDecor } from '@/templates/evening/components/EveningCallaDecor';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EVE_CONTAINER, resolveEveningLocationLabel } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningLocationsSectionProps = {
  content: SiteContent;
};

type LocationBlockProps = {
  label: string;
  address: string;
  mapUrl: string;
  designImage: string;
};

const LocationBlock = ({ label, address, mapUrl, designImage }: LocationBlockProps) => (
  <div className="relative z-[1] px-1 text-center">
    <h3 className="break-words font-eve-body text-[clamp(1.65rem,6.5vw,3rem)] capitalize leading-none text-white">
      {label}
    </h3>
    <p className="mx-auto mt-4 max-w-[380px] break-words font-eve-body text-[clamp(1rem,3vw,1.35rem)] leading-snug text-white/90">
      {address}
    </p>
    <div className="mx-auto mt-7 aspect-[3/4] w-[min(180px,52vw)] shrink-0 overflow-hidden rounded-2xl border border-white/80">
      <img
        src={designImage}
        alt=""
        aria-hidden
        className="h-full w-full object-cover object-center"
        loading="lazy"
        draggable={false}
      />
    </div>
    <div className="mt-6 flex justify-center px-2">
      <EveningMapButton href={mapUrl} />
    </div>
  </div>
);

export const EveningLocationsSection = ({ content }: EveningLocationsSectionProps) => {
  const layout = content.classicLayout;

  return (
    <EveningBlackSection tornTop tornBottom="concave">
      <div className={cn(EVE_CONTAINER, 'relative px-5 py-12 sm:px-6 sm:py-16')}>
        <EveningSectionTitle
          split
          className="mb-10 sm:mb-14 [&>span:first-child]:-translate-x-[0.35em] [&>span:last-child]:translate-x-[0.3em] sm:[&>span:first-child]:-translate-x-[1.02em] sm:[&>span:last-child]:translate-x-[0.9em] md:[&>span:last-child]:translate-x-[1.2em]"
        >
          {resolveEveningLocationLabel(layout.locationLabel)}
        </EveningSectionTitle>

        <div className="relative z-[1] space-y-16">
          <LocationBlock
            label={layout.locationOneTitle}
            address={layout.locationOneAddress}
            mapUrl={layout.locationOneMapUrl}
            designImage={EVE_ASSETS.locationDesign1}
          />

          <LocationBlock
            label={layout.locationTwoTitle}
            address={layout.locationTwoAddress}
            mapUrl={layout.locationTwoMapUrl}
            designImage={EVE_ASSETS.locationDesign2}
          />
        </div>
      </div>

      <EveningCallaDecor
        src={`${EVE_ASSETS.callaLiliesRight}?v=6`}
        side="right"
        tone="natural"
        className="bottom-[4.5rem] sm:bottom-[5.5rem]"
      />
    </EveningBlackSection>
  );
};
