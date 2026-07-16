import type { Site } from '@/lib/schemas';
import { normalizeSiteContent } from '@/lib/siteContent';
import { InvitationReveal, RevealBlock } from '@/components/InvitationReveal';
import { PolaroidSection } from '@/sections/PolaroidSection';
import { CoupleNamesSection } from '@/sections/CoupleNamesSection';
import { MusicControlSection } from '@/sections/MusicControlSection';
import { InvitationSection } from '@/sections/InvitationSection';
import { CalendarSection } from '@/sections/CalendarSection';
import { ProgramSection } from '@/sections/ProgramSection';
import { DressCodeSection } from '@/sections/DressCodeSection';
import { VenueSection } from '@/sections/VenueSection';
import { WishesSection } from '@/sections/WishesSection';
import { RsvpSection } from '@/sections/RsvpSection';
import { CountdownSection } from '@/sections/CountdownSection';
import { OrganizerSection } from '@/sections/OrganizerSection';
import { FooterSection } from '@/sections/FooterSection';
import { TemplateBackground } from '@/components/TemplateBackground';
import {
  TemplateSpacingProvider,
  editorialSpacing,
} from '@/templates/TemplateSpacingContext';
import '@/styles/editorialFonts.css';

type TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

const WeddingSections = ({
  site,
  isPlaying,
  canPlayMusic,
  onToggleMusic,
}: TemplateProps) => {
  const content = normalizeSiteContent(site.content);

  return (
    <InvitationReveal>
      <RevealBlock>
        <PolaroidSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <CoupleNamesSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <InvitationSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <MusicControlSection
          content={content}
          isPlaying={isPlaying}
          canPlay={canPlayMusic}
          onToggleMusic={onToggleMusic}
        />
      </RevealBlock>
      <RevealBlock>
        <CalendarSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <ProgramSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <DressCodeSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <VenueSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <WishesSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <RsvpSection slug={site.slug} content={content} />
      </RevealBlock>
      <RevealBlock>
        <CountdownSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <OrganizerSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <FooterSection content={content} />
      </RevealBlock>
    </InvitationReveal>
  );
};

export const EditorialTemplate = (props: TemplateProps) => {
  const content = normalizeSiteContent(props.site.content);

  return (
    <TemplateSpacingProvider value={editorialSpacing}>
      <TemplateBackground backgroundImageUrl={content.backgroundImageUrl}>
        <WeddingSections {...props} />
      </TemplateBackground>
    </TemplateSpacingProvider>
  );
};
