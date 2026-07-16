import type { SiteContent } from '@/lib/schemas';
import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningRedSection } from '@/templates/evening/components/EveningRedSection';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningDressCodeSectionProps = {
  content: SiteContent;
};

export const EveningDressCodeSection = ({ content }: EveningDressCodeSectionProps) => {
  const text =
    content.dressCode.text ||
    'Мы стараемся сделать праздник красивым и будем рады, если вы поддержите цветовую палитру нашей свадьбы.';

  return (
    <EveningRedSection tornTop tornBottom="convex">
      <div className={cn(EVE_CONTAINER, 'px-5 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20')}>
        <EveningSectionTitle
          split
          className="mb-8 [&>span:last-child]:translate-x-[0.45em] sm:[&>span:last-child]:translate-x-[1.15em]"
        >
          ДРЕСС КОД
        </EveningSectionTitle>

        <div className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl">
          <img
            src={`${EVE_ASSETS.dressCodeBoard}?v=9`}
            alt="Примеры образов дресс-кода: шампань, молоко и чёрный"
            className="mx-auto block h-auto w-full select-none rounded-2xl object-contain [filter:none]"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        <p className="mx-auto mt-8 max-w-[460px] text-center font-eve-body text-[clamp(1.05rem,3.5vw,1.5rem)] leading-[1.55] text-white/90 sm:mt-10 sm:text-right">
          {text}
        </p>
      </div>
    </EveningRedSection>
  );
};
