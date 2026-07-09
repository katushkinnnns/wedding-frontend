import { useEffect, useState } from 'react';
import type { SiteContent } from '@/lib/schemas';
import { resolveMediaUrl } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const PolaroidSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const { polaroid } = content;
  const [isLoaded, setIsLoaded] = useState(false);
  const imageUrl = resolveMediaUrl(polaroid.imageUrl);

  useEffect(() => {
    setIsLoaded(false);
    if (!imageUrl) return;

    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setIsLoaded(true);

    return () => {
      img.onload = null;
    };
  }, [imageUrl]);

  if (!polaroid.showPhoto) return null;

  return (
    <section className={cn('px-6', spacing.heroTop, spacing.heroBottom)}>
      <div className="mx-auto flex max-w-sm justify-center">
        <div
          className={cn(
            'relative w-full max-w-[280px]',
            polaroid.showFrame &&
              'rounded-sm bg-white p-3 pb-10 shadow-[0_12px_40px_rgba(44,44,44,0.14)] rotate-[-1.5deg]'
          )}
        >
          {imageUrl ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
              {!isLoaded && (
                <div className="absolute inset-0 animate-pulse bg-sand/25" aria-hidden />
              )}
              <img
                src={imageUrl}
                alt={content.coupleNames}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onLoad={() => setIsLoaded(true)}
                className={cn(
                  'h-full w-full object-cover grayscale transition-opacity duration-300',
                  isLoaded ? 'opacity-100' : 'opacity-0'
                )}
              />
            </div>
          ) : (
            <div className="invite-body flex aspect-[4/5] w-full items-center justify-center rounded-sm bg-charcoal/5 text-charcoal/40">
              Фото пары
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
