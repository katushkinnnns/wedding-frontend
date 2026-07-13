import { useState } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { Wedding1StaggerIn } from '@/templates/wedding1/components/Wedding1StaggerIn';
import { Wedding1SectionTitle } from '@/templates/wedding1/components/Wedding1SectionTitle';
import { Wedding1WhiteSection } from '@/templates/wedding1/components/Wedding1WhiteSection';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

const DEFAULT_COLORS = ['#d4c4b0', '#b8a088', '#8b7355', '#c9b8a8', '#a89078', '#6e5a48'];
const COLOR_STAGGER_S = 0.1;
const COLOR_REVEAL_DURATION = 0.55;

type Wedding1DressCodeSectionProps = {
  content: SiteContent;
};

type Wedding1DressCodeImageProps = {
  src: string;
  delay: number;
};

const Wedding1DressCodeImage = ({ src, delay }: Wedding1DressCodeImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Wedding1StaggerIn delay={delay} duration={0.75}>
      <div className="relative mx-auto mt-8 max-w-[280px] overflow-hidden rounded-[20px] shadow-[0_14px_42px_rgba(110,146,202,0.18)]">
        {!isLoaded && (
          <div className="aspect-[4/5] w-full animate-pulse bg-white/80" aria-hidden />
        )}
        <img
          src={src}
          alt="Пример образа"
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={cn(
            'h-auto w-full rounded-[20px] object-contain transition-opacity duration-500',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      </div>
    </Wedding1StaggerIn>
  );
};

export const Wedding1DressCodeSection = ({ content }: Wedding1DressCodeSectionProps) => {
  const colors = content.dressCode.colors?.length
    ? content.dressCode.colors.slice(0, 6)
    : [...DEFAULT_COLORS];
  const dressImage = resolveMediaUrl(content.dressCode.images?.[0]);
  const text =
    content.dressCode.text ||
    'Мы очень ждём и с удовольствием готовимся к нашему незабываемому дню! Поддержите нас вашими улыбками и объятиями, а также красивыми нарядами в палитре торжества.';

  while (colors.length < 6) {
    colors.push(DEFAULT_COLORS[colors.length] || '#d4c4b0');
  }

  const imageDelay = colors.length * COLOR_STAGGER_S + 0.08;
  const textDelay = imageDelay + (dressImage ? 0.12 : 0);

  return (
    <Wedding1WhiteSection overlapTop waveBottom>
      <div className={cn(W1_CONTAINER, 'relative px-6 py-16')}>
        <Wedding1SectionTitle ornament className="mb-12">
          дресс-код
        </Wedding1SectionTitle>

        <div className="mx-auto grid max-w-[320px] grid-cols-3 gap-3">
          {colors.map((color, index) => (
            <Wedding1StaggerIn
              key={`${color}-${index}`}
              delay={index * COLOR_STAGGER_S}
              duration={COLOR_REVEAL_DURATION}
            >
              <div
                className="aspect-square rounded-full border border-white/80 shadow-[0_6px_18px_rgba(110,146,202,0.14)]"
                style={{ backgroundColor: color }}
                aria-hidden
              />
            </Wedding1StaggerIn>
          ))}
        </div>

        {dressImage && <Wedding1DressCodeImage src={dressImage} delay={imageDelay} />}

        <Wedding1StaggerIn delay={textDelay} duration={0.85}>
          <p className="mx-auto mt-12 max-w-[460px] text-center font-w1-heading text-2xl leading-[1.55] text-black/80">
            {text}
          </p>
        </Wedding1StaggerIn>
      </div>
    </Wedding1WhiteSection>
  );
};
