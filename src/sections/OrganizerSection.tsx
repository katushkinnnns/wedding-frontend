import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTemplateSpacing } from '@/templates/TemplateSpacingContext';

export const OrganizerSection = ({ content }: { content: SiteContent }) => {
  const spacing = useTemplateSpacing();
  const { organizer } = content;
  if (!organizer.name && !organizer.phone && !organizer.telegram) return null;

  return (
    <section className={cn('px-6 max-w-lg mx-auto text-center', spacing.block)}>
      <FadeIn distance={48} duration={1.2}>
        {organizer.role && <p className="invite-label mb-3">{organizer.role}</p>}
        {organizer.name && (
          <p className="invite-title text-2xl md:text-3xl mb-4">{organizer.name}</p>
        )}
        {organizer.note && <p className="invite-body mb-6">{organizer.note}</p>}
        <div className="flex flex-col items-center gap-3">
          {organizer.phone && (
            <Button variant="outline" asChild className="invite-ui">
              <a href={`tel:${organizer.phone.replace(/\s/g, '')}`}>{organizer.phone}</a>
            </Button>
          )}
          {organizer.telegram && (
            <Button variant="ghost" asChild className="invite-ui underline underline-offset-4">
              <a
                href={
                  organizer.telegram.startsWith('http')
                    ? organizer.telegram
                    : `https://t.me/${organizer.telegram.replace('@', '')}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {organizer.telegram}
              </a>
            </Button>
          )}
        </div>
      </FadeIn>
    </section>
  );
};
