import { format } from 'date-fns';
import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

const formatWeddingDate = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return format(date, 'dd.MM.yyyy');
};

export const CoupleNamesSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const weddingDateLabel = formatWeddingDate(content.weddingDate);

  return (
    <section className={cn('px-6 text-center', spacing.namesBottom)}>
      <FadeIn direction="right" distance={64} duration={1.5}>
        <h1 className="invite-title text-[clamp(2.75rem,11vw,5rem)]">
          {content.coupleNames}
        </h1>
      </FadeIn>
      {weddingDateLabel && (
        <FadeIn delay={0.1} distance={40} duration={1.2}>
          <p className="invite-body mt-6 text-lg tracking-[0.12em] md:text-xl">
            {weddingDateLabel}
          </p>
        </FadeIn>
      )}
    </section>
  );
};
