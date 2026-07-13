import { useMemo, useState, type ReactNode } from 'react';
import type { Site } from '@/lib/schemas';
import { cn } from '@/lib/utils';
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
import { ClassicOpenScreen } from '@/components/classic/ClassicOpenScreen';
import {
  ClassicAlbumSection,
  ClassicCalendarBlock,
  ClassicCountdownBlock,
  ClassicHeroText,
  ClassicQuote,
  ClassicSectionLabel,
  ClassicVenueBlock,
  ClassicWishesBlock,
} from '@/components/classic/ClassicBlocks';
import { NewspaperTemplate } from '@/templates/newspaper/NewspaperTemplate';
import { Wedding1Template } from '@/templates/wedding1/Wedding1Template';
import {
  TemplateSpacingProvider,
  classicSpacing,
  editorialSpacing,
} from '@/templates/TemplateSpacingContext';

type TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

type ClassicWeddingSectionsProps = TemplateProps;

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

const ClassicWeddingSections = ({
  site,
  isPlaying,
  canPlayMusic,
  onToggleMusic,
}: ClassicWeddingSectionsProps) => {
  const content = normalizeSiteContent(site.content);
  const classicText = content.classicLayout;

  return (
    <InvitationReveal>
      <RevealBlock>
        <PolaroidSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <CoupleNamesSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <ClassicHeroText
          title={classicText.invitationTitle}
          paragraphs={content.invitationText}
          palette={classicText.blockDesign.hero}
        />
      </RevealBlock>
      <RevealBlock>
        <ClassicCalendarBlock
          weddingDate={content.weddingDate}
          waitingLabel={classicText.waitingLabel}
          palette={classicText.blockDesign.date}
        />
      </RevealBlock>
      <RevealBlock>
        <ClassicSectionLabel text={classicText.locationLabel} />
      </RevealBlock>
      <RevealBlock>
        <ClassicVenueBlock
          badge="Локация 1"
          title={classicText.locationOneTitle}
          address={classicText.locationOneAddress}
          mapUrl={classicText.locationOneMapUrl}
          palette={classicText.blockDesign.locationOne}
        />
      </RevealBlock>
      <RevealBlock>
        <ClassicVenueBlock
          badge="Локация 2"
          title={classicText.locationTwoTitle}
          address={classicText.locationTwoAddress}
          mapUrl={classicText.locationTwoMapUrl}
          palette={classicText.blockDesign.locationTwo}
        />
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
        <ClassicQuote text={classicText.quoteText} />
      </RevealBlock>
      <RevealBlock>
        <ClassicSectionLabel text={classicText.timingLabel} />
      </RevealBlock>
      <RevealBlock>
        <div className="mx-6 border" style={{ backgroundColor: classicText.blockDesign.timing.background, borderColor: classicText.blockDesign.timing.border, color: classicText.blockDesign.timing.text }}>
          <ProgramSection content={content} />
        </div>
      </RevealBlock>
      <RevealBlock>
        <ClassicSectionLabel text={classicText.wishesLabel} />
      </RevealBlock>
      <RevealBlock>
        <ClassicWishesBlock text={content.wishes.text} palette={classicText.blockDesign.wishes} />
      </RevealBlock>
      <RevealBlock>
        <DressCodeSection content={content} />
      </RevealBlock>
      <RevealBlock>
        <ClassicAlbumSection content={content} palette={classicText.blockDesign.album} />
      </RevealBlock>
      <RevealBlock>
        <ClassicSectionLabel text={classicText.contactsLabel} />
      </RevealBlock>
      <RevealBlock>
        <div className="mx-6 border" style={{ backgroundColor: classicText.blockDesign.contacts.background, borderColor: classicText.blockDesign.contacts.border, color: classicText.blockDesign.contacts.text }}>
          <OrganizerSection content={content} />
        </div>
      </RevealBlock>
      <RevealBlock>
        <ClassicSectionLabel text={classicText.formLabel} />
      </RevealBlock>
      <RevealBlock>
        <div className="mx-6 border" style={{ backgroundColor: classicText.blockDesign.form.background, borderColor: classicText.blockDesign.form.border, color: classicText.blockDesign.form.text }}>
          <RsvpSection slug={site.slug} content={content} />
        </div>
      </RevealBlock>
      <RevealBlock>
        <ClassicCountdownBlock
          weddingDate={content.weddingDate}
          title={classicText.countdownTitle}
          palette={classicText.blockDesign.countdown}
        />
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

export const ClassicTemplate = (props: TemplateProps) => {
  const content = normalizeSiteContent(props.site.content);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);

  const initials = useMemo(() => {
    const words = content.coupleNames
      .split(/[\s/&,-]+/)
      .map((word) => word.trim())
      .filter(Boolean);
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    const compact = content.coupleNames.replace(/\s+/g, '');
    return compact.slice(0, 2).toUpperCase();
  }, [content.coupleNames]);

  return (
    <TemplateSpacingProvider value={classicSpacing}>
      <TemplateBackground
        backgroundImageUrl={content.backgroundImageUrl}
        className="classic-theme bg-[#f7f7f4]"
      >
        <div className="relative min-h-screen">
          <ClassicOpenScreen
            isOpen={isInvitationOpened}
            initials={initials}
            onOpen={() => setIsInvitationOpened(true)}
          />
          <div
            className={cn(
              'max-w-4xl mx-auto border-x border-black/10 min-h-screen bg-[#fbfbf9] transition-all duration-700',
              isInvitationOpened ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
            )}
          >
            <ClassicWeddingSections {...props} />
          </div>
        </div>
      </TemplateBackground>
    </TemplateSpacingProvider>
  );
};

export const TemplateRenderer = (props: TemplateProps) => {
  const slug = props.site.template?.slug || 'editorial';
  if (slug === 'classic') return <ClassicTemplate {...props} />;
  if (slug === 'newspaper') return <NewspaperTemplate {...props} />;
  if (slug === 'wedding_1') return <Wedding1Template {...props} />;
  return <EditorialTemplate {...props} />;
};

export const AdminLayout = ({ children }: { children: ReactNode }) => (
  <div className={cn('min-h-screen bg-cream')}>{children}</div>
);
