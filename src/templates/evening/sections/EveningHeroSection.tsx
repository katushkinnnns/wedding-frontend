import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { getPolaroidImages } from '@/lib/siteContent';
import { EVE_ASSETS } from '@/templates/evening/assets';
import {
  formatEveningDateRu,
  getEveningCoupleInitials,
} from '@/templates/evening/theme';

type EveningHeroSectionProps = {
  content: SiteContent;
};

/** Первый экран: без w-screen/translate — иначе прыжок при появлении скроллбара */
export const EveningHeroSection = ({ content }: EveningHeroSectionProps) => {
  const photos = getPolaroidImages(content.polaroid).map(resolveMediaUrl).filter(Boolean);
  const photoUrl = photos[0] || EVE_ASSETS.couplePhoto;
  const initials = getEveningCoupleInitials(content.coupleNames);
  const dateLabel = formatEveningDateRu(content.weddingDate);

  return (
    <section className="relative h-[100dvh] min-h-[100svh] w-full overflow-hidden bg-eve-black">
      <img
        src={photoUrl}
        alt=""
        className="absolute inset-0 size-full object-cover object-[center_28%] sm:object-center"
        loading="eager"
        decoding="async"
        draggable={false}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-5 pt-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center">
        <p className="max-w-full text-balance font-eve-script text-[clamp(2.5rem,12vw,5.25rem)] leading-none text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
          {initials}
        </p>
        <p className="mt-3 max-w-full px-1 font-eve-body text-[clamp(0.95rem,3.6vw,1.4rem)] tracking-[0.08em] text-white/90 sm:tracking-[0.14em]">
          {dateLabel}
        </p>
      </div>
    </section>
  );
};
