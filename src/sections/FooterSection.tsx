import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const FooterSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();

  return (
    <footer className={cn('px-6 text-center border-t border-charcoal/10', spacing.footer)}>
      <FadeIn>
        {content.footerBadge.show && (
          <p className="invite-label inline-block px-2">{content.footerBadge.text}</p>
        )}
      </FadeIn>
    </footer>
  );
};
