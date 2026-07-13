import type { SiteContent } from '@/lib/schemas';
import { Wedding1QuoteCloud } from '@/templates/wedding1/components/Wedding1QuoteCloud';
import { Wedding1SkySection } from '@/templates/wedding1/components/Wedding1SkySection';
import { W1_CONTAINER } from '@/templates/wedding1/theme';
import { cn } from '@/lib/utils';

type Wedding1QuoteSectionProps = {
  content: SiteContent;
};

export const Wedding1QuoteSection = ({ content }: Wedding1QuoteSectionProps) => {
  const layout = content.classicLayout;

  return (
    <Wedding1SkySection waveTop>
      <div className={cn(W1_CONTAINER, 'flex items-center justify-center px-6 py-12')}>
        <Wedding1QuoteCloud quote={layout.quoteText} author={layout.quoteAuthor} />
      </div>
    </Wedding1SkySection>
  );
};
