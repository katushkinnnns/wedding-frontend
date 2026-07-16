import type { SiteContent } from '@/lib/schemas';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EveningDetailMark } from '@/templates/evening/components/EveningDetailMark';
import { EveningWineBottleDecor } from '@/templates/evening/components/EveningWineBottleDecor';
import { defaultEveningDetails, EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningDetailsSectionProps = {
  content: SiteContent;
};

const LEGACY_WISHES_TEXT = new Set([
  'Будем рады вместо цветов увидеть бутылку вина',
  'Будем рады вместо цветов увидеть бутылочку вина на ваш вкус',
  'Будем рады вместо цветов увидеть бутылочку вина на ваш вкус.',
  'Будем рады вместо цветов\nувидеть бутылочку вина\nна ваш вкус.',
]);

const resolveWishesText = (content: SiteContent) => {
  const wishesText = content.wishes.text?.trim();
  if (!wishesText || LEGACY_WISHES_TEXT.has(wishesText)) {
    return defaultEveningDetails[0].replace(/\n/g, ' ');
  }
  return wishesText.replace(/\n/g, ' ');
};

export const EveningDetailsSection = ({ content }: EveningDetailsSectionProps) => {
  const wishesBody = resolveWishesText(content);
  const title = content.wishes.title || 'Details';

  return (
    <EveningBlackSection
      tornTop
      tornBottom="concave"
      backgroundImage={EVE_ASSETS.wishesStarry}
      backgroundOverlay="linear-gradient(rgba(10,10,10,0.2), rgba(10,10,10,0.45))"
    >
      <div className={cn(EVE_CONTAINER, 'relative px-5 pb-28 pt-12 sm:px-6 sm:pb-36 sm:pt-16')}>
        <EveningSectionTitle className="mb-12">{title}</EveningSectionTitle>

        {/* По центру; справа снизу свободно под бутылку */}
        <div className="relative z-[1] mx-auto flex max-w-[min(100%,340px)] items-start justify-center gap-2.5 pb-8 text-center sm:max-w-[380px]">
          <EveningDetailMark />
          <p className="min-w-0 flex-1 text-center font-eve-body text-[clamp(1.05rem,3.2vw,1.45rem)] leading-[1.55] text-white/95">
            {wishesBody}
          </p>
        </div>
      </div>

      <EveningWineBottleDecor
        className="absolute bottom-14 right-3 z-50 h-[145px] w-[66px] sm:right-5 sm:bottom-16 sm:h-[170px] sm:w-[78px]"
      />
    </EveningBlackSection>
  );
};
