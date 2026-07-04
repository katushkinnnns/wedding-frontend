import type { ReactNode } from 'react';
import type { Site } from '@/lib/schemas';
import { cn } from '@/lib/utils';
import { HeroSection } from '@/sections/HeroSection';
import { InvitationSection } from '@/sections/InvitationSection';
import { CalendarSection } from '@/sections/CalendarSection';
import { CountdownSection } from '@/sections/CountdownSection';
import { ProgramSection } from '@/sections/ProgramSection';
import { DressCodeSection } from '@/sections/DressCodeSection';
import { VenueSection } from '@/sections/VenueSection';
import { RsvpSection } from '@/sections/RsvpSection';
import { FooterSection } from '@/sections/FooterSection';
import { resolveMediaUrl } from '@/lib/api';

type TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

const WeddingSections = ({
  site,
  isPlaying,
  isMuted,
  onToggleMusic,
  onMuteToggle,
}: TemplateProps) => {
  const { content } = site;
  const bgMusic = resolveMediaUrl(content.audio?.backgroundUrl);

  return (
    <>
      <HeroSection
        content={content}
        isPlaying={isPlaying}
        isMuted={isMuted}
        onToggleMusic={onToggleMusic}
        onMuteToggle={onMuteToggle}
        hasMusic={Boolean(bgMusic)}
      />
      <InvitationSection content={content} />
      <CalendarSection content={content} />
      <CountdownSection content={content} />
      <ProgramSection content={content} />
      <DressCodeSection content={content} />
      <VenueSection content={content} />
      <RsvpSection slug={site.slug} giftWishesHint={content.giftWishesHint} />
      <FooterSection content={content} />
    </>
  );
};

export const EditorialTemplate = (props: TemplateProps) => (
  <div className="bg-cream text-charcoal min-h-screen">
    <WeddingSections {...props} />
  </div>
);

export const ClassicTemplate = (props: TemplateProps) => (
  <div className="bg-[#FAFAFA] text-charcoal min-h-screen">
    <div className="max-w-4xl mx-auto border-x border-charcoal/10 min-h-screen">
      <WeddingSections {...props} />
    </div>
  </div>
);

export const TemplateRenderer = (props: TemplateProps) => {
  const slug = props.site.template?.slug || 'editorial';
  if (slug === 'classic') return <ClassicTemplate {...props} />;
  return <EditorialTemplate {...props} />;
};

export const AdminLayout = ({ children }: { children: ReactNode }) => (
  <div className={cn('min-h-screen bg-cream')}>
    {children}
  </div>
);
