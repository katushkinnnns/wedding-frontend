import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';

export const InvitationSection = ({ content }: { content: SiteContent }) => (
  <section className="px-6 py-20 max-w-2xl mx-auto text-center">
    <FadeIn>
      <h2 className="font-heading text-3xl md:text-4xl mb-10 text-charcoal">Дорогие гости</h2>
      <div className="space-y-6 text-charcoal/80 leading-relaxed text-lg">
        {content.invitationText.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </FadeIn>
  </section>
);
