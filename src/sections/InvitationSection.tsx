import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const InvitationSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();

  return (
    <section className={cn('px-6 max-w-2xl mx-auto text-center', spacing.block)}>
      <FadeIn direction="right" distance={80} duration={1.5}>
        <h2 className="invite-title text-[clamp(2.25rem,8vw,3.75rem)] mb-10">Дорогие гости</h2>
      </FadeIn>
      <FadeIn delay={0.12} distance={48} duration={1.2}>
        <div className="invite-body space-y-6 text-base md:text-lg">
          {content.invitationText.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </FadeIn>
    </section>
  );
};
