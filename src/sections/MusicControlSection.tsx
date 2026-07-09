import type { KeyboardEvent } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { MusicNoteIcon } from '@/components/MusicNoteIcon';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

type MusicControlSectionProps = {
  content: SiteContent;
  isPlaying: boolean;
  canPlay: boolean;
  onToggleMusic: () => void;
};

export const MusicControlSection = ({
  content,
  isPlaying,
  canPlay,
  onToggleMusic,
}: MusicControlSectionProps) => {
  const spacing = useTemplateSpacing();
  const { audio } = content;
  if (!audio.showControl) return null;

  const melodyUrl = audio.melodyUrl || audio.backgroundUrl || '';
  if (!melodyUrl) return null;

  const melodyLabel = audio.melodyLabel || 'Мелодия нашей пары';

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (canPlay) onToggleMusic();
    }
  };

  const handleClick = () => {
    if (canPlay) onToggleMusic();
  };

  const controlClassName = cn(
    'flex flex-col items-center gap-4 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/25 rounded-sm',
    canPlay ? 'hover:scale-[1.02] cursor-pointer' : 'cursor-not-allowed opacity-60'
  );

  return (
    <section className={cn('px-6', spacing.blockTight)}>
      <FadeIn direction="right" distance={72} duration={1.4} className="flex flex-col items-center">
        <button
          type="button"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          aria-label={isPlaying ? 'Пауза' : melodyLabel}
          aria-disabled={!canPlay}
          disabled={!canPlay}
          tabIndex={0}
          className={controlClassName}
        >
          <MusicNoteIcon isPlaying={isPlaying} />
          <span className="invite-body text-base md:text-lg">{melodyLabel}</span>
          {!canPlay && (
            <span className="invite-label text-[0.58rem] tracking-[0.14em] text-charcoal/70">
              Загрузите mp3 в админке, чтобы включить
            </span>
          )}
        </button>
      </FadeIn>
    </section>
  );
};
