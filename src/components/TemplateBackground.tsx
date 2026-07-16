import type { ReactNode } from 'react';
import { resolveMediaUrl } from '@/lib/api';
import { cn } from '@/lib/utils';

type TemplateBackgroundProps = {
  backgroundImageUrl?: string;
  children: ReactNode;
  className?: string;
};

export const TemplateBackground = ({
  backgroundImageUrl,
  children,
  className = '',
}: TemplateBackgroundProps) => {
  const backgroundSrc = backgroundImageUrl ? resolveMediaUrl(backgroundImageUrl) : '';

  return (
    <div className={cn('invitation-theme relative min-h-screen bg-white', className)}>
      {backgroundSrc ? (
        <div
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            backgroundImage: `url(${backgroundSrc})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
          }}
          aria-hidden
        />
      ) : null}
      <div className="relative z-0">{children}</div>
    </div>
  );
};
