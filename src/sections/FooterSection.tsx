import type { SiteContent } from '@/lib/schemas';
import { FadeIn } from '@/components/FadeIn';

export const FooterSection = ({ content }: { content: SiteContent }) => (
  <footer className="px-6 py-16 text-center border-t border-brown/10">
    <FadeIn>
      <p className="font-heading text-2xl italic text-brown">{content.footerText}</p>
    </FadeIn>
  </footer>
);
