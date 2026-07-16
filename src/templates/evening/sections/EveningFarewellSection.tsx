import { EVE_ASSETS } from '@/templates/evening/assets';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

export const EveningFarewellSection = () => (
  <EveningBlackSection tornTop>
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <img
        src={`${EVE_ASSETS.farewellSky}?v=2`}
        alt=""
        className="absolute inset-0 size-full object-cover object-center"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-eve-black/30 via-transparent to-transparent" />
    </div>

    <div className={cn(EVE_CONTAINER, 'relative z-10 flex justify-center px-5 pb-5 pt-9 sm:pb-6 sm:pt-11')}>
      <div className="relative w-full max-w-[480px] overflow-visible sm:max-w-[520px]">
        <img
          src={`${EVE_ASSETS.farewellHands}?v=6`}
          alt=""
          className="block h-auto w-full max-w-none select-none object-contain object-center"
          draggable={false}
        />
        <p className="pointer-events-none absolute inset-x-[6%] bottom-[7%] text-center font-eve-script text-[clamp(1.4rem,5.8vw,2.25rem)] leading-none tracking-wide text-[#fff6ea] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:inset-x-[8%] sm:bottom-[8%]">
          до скорой встречи
        </p>
      </div>
    </div>
  </EveningBlackSection>
);
