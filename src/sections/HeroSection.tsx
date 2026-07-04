import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';

type HeroSectionProps = {
  content: SiteContent;
  isPlaying: boolean;
  isMuted: boolean;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
  hasMusic: boolean;
};

export const HeroSection = ({
  content,
  isPlaying,
  isMuted,
  onToggleMusic,
  onMuteToggle,
  hasMusic,
}: HeroSectionProps) => {
  const weddingDate = new Date(content.weddingDate);
  const heroUrl = resolveMediaUrl(content.heroImageUrl);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      {heroUrl ? (
        <div className="absolute inset-0">
          <img src={heroUrl} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/60 to-cream" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-sand/20 to-cream" />
      )}

      <FadeIn className="relative z-10 max-w-3xl">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-brown/70">{content.heroTitle}</p>
        <h1 className="font-heading text-5xl md:text-7xl font-medium text-charcoal mb-6 leading-tight">
          {content.coupleNames}
        </h1>
        <p className="font-heading text-2xl md:text-3xl text-brown italic">
          {format(weddingDate, 'd MMMM yyyy', { locale: ru })}
        </p>
      </FadeIn>

      {hasMusic && (
        <div className="fixed bottom-6 right-6 z-50 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Пауза' : 'Включить музыку'}
          >
            {isPlaying ? 'Пауза' : 'Музыка'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onMuteToggle}
            aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>
      )}
    </section>
  );
};
