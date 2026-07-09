import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const WishesSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  if (!content.wishes.text.trim()) return null;

  return (
    <section className={cn('px-6 max-w-2xl mx-auto text-center', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] mb-8">
          {content.wishes.title}
        </h2>
      </FadeIn>
      <FadeIn delay={0.12} distance={48} duration={1.2}>
        <p className="invite-body mx-auto max-w-xl text-base md:text-lg whitespace-pre-line">
          {content.wishes.text}
        </p>
      </FadeIn>
    </section>
  );
};
