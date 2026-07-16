import type { KeyboardEvent } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { EveningBlackSection } from '@/templates/evening/components/EveningBlackSection';
import { EveningSectionTitle } from '@/templates/evening/components/EveningSectionTitle';
import { EVE_CONTAINER } from '@/templates/evening/theme';
import { cn } from '@/lib/utils';

type EveningAlbumSectionProps = {
  content: SiteContent;
};

export const EveningAlbumSection = ({ content }: EveningAlbumSectionProps) => {
  const layout = content.classicLayout;
  const title = layout.albumTitle || 'Чат для гостей';
  const text =
    layout.albumText ||
    'Предлагаем вступить в чат гостей, здесь можно обмениваться фото и видео со свадьбы';

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <EveningBlackSection>
      <div className={cn(EVE_CONTAINER, 'px-6 py-16 text-center')}>
        <EveningSectionTitle className="mb-8">
          {title}
        </EveningSectionTitle>

        <p className="mx-auto mb-10 max-w-[360px] font-eve-body text-[clamp(1.05rem,3.2vw,1.4rem)] leading-[1.55] text-white/90">
          {text}
        </p>

        <div className="mx-auto mb-8 flex max-w-[280px] items-center justify-center">
          <div className="rounded-[28px] border border-white/20 bg-black/20 px-4 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <div className="mx-auto size-[120px] rounded-full bg-white/10" aria-hidden />
            <div className="mt-4 space-y-2">
              <div className="mx-auto h-2 w-[70%] rounded bg-white/20" />
              <div className="mx-auto h-2 w-[55%] rounded bg-white/15" />
              <div className="mx-auto h-2 w-[65%] rounded bg-white/10" />
            </div>
          </div>
        </div>

        <a
          href={content.organizer.telegram?.startsWith('http') ? content.organizer.telegram : '#'}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={0}
          aria-label="Вступить в чат гостей"
          onKeyDown={handleKeyDown}
          className="inline-flex h-[55px] w-full max-w-[286px] min-w-0 items-center justify-center border border-white/80 px-4 font-eve-body text-[clamp(1rem,3.5vw,1.5rem)] uppercase tracking-wide text-white transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:px-8"
        >
          вступить
        </a>
      </div>
    </EveningBlackSection>
  );
};
