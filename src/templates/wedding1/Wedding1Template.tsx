import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import '@/templates/wedding1/wedding1Fonts.css';
import type { Site } from '@/lib/schemas';
import { normalizeSiteContent } from '@/lib/siteContent';
import { TemplateBackground } from '@/components/TemplateBackground';
import { InvitationReveal } from '@/components/InvitationReveal';
import { Wedding1RevealBlock } from '@/templates/wedding1/components/Wedding1RevealBlock';
import { MusicControlSection } from '@/sections/MusicControlSection';
import { FooterSection } from '@/sections/FooterSection';
import { Wedding1OpenScreen } from '@/templates/wedding1/components/Wedding1OpenScreen';
import { Wedding1HeroSection } from '@/templates/wedding1/sections/Wedding1HeroSection';
import { Wedding1LocationsSection } from '@/templates/wedding1/sections/Wedding1LocationsSection';
import { Wedding1QuoteSection } from '@/templates/wedding1/sections/Wedding1QuoteSection';
import { Wedding1TimingSection } from '@/templates/wedding1/sections/Wedding1TimingSection';
import { Wedding1DressCodeSection } from '@/templates/wedding1/sections/Wedding1DressCodeSection';
import { Wedding1RsvpSection } from '@/templates/wedding1/sections/Wedding1RsvpSection';
import { Wedding1CountdownSection } from '@/templates/wedding1/sections/Wedding1CountdownSection';
import { Wedding1WhiteSection } from '@/templates/wedding1/components/Wedding1WhiteSection';
import {
  TemplateSpacingProvider,
  wedding1Spacing,
} from '@/templates/TemplateSpacingContext';
type Wedding1TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

export const Wedding1Template = ({
  site,
  isPlaying,
  canPlayMusic,
  onPlayMusic,
  onToggleMusic,
}: Wedding1TemplateProps) => {
  const content = normalizeSiteContent(site.content);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);

  return (
    <TemplateSpacingProvider value={wedding1Spacing}>
      <TemplateBackground className="wedding1-theme bg-white">
        <div className="relative min-h-screen">
          <AnimatePresence>
            {!isInvitationOpened && (
              <Wedding1OpenScreen
                key="wedding1-open-screen"
                content={content}
                canPlayMusic={canPlayMusic}
                onPlayMusic={onPlayMusic}
                onOpen={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                  setIsInvitationOpened(true);
                }}
              />
            )}
          </AnimatePresence>

          {isInvitationOpened && (
            <div className="mx-auto min-h-screen max-w-[600px] border-x border-black/5 bg-white">
              <InvitationReveal>
                <Wedding1RevealBlock>
                  <Wedding1HeroSection content={content} isPhotoEngaged={isInvitationOpened} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1QuoteSection content={content} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1LocationsSection content={content} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1TimingSection content={content} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1DressCodeSection content={content} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1RsvpSection slug={site.slug} content={content} />
                </Wedding1RevealBlock>
                <Wedding1RevealBlock>
                  <Wedding1CountdownSection content={content} />
                </Wedding1RevealBlock>
                {content.audio.showControl && (
                  <Wedding1RevealBlock>
                    <Wedding1WhiteSection>
                      <div className="flex justify-center py-8">
                        <MusicControlSection
                          content={content}
                          isPlaying={isPlaying}
                          canPlay={canPlayMusic}
                          onToggleMusic={onToggleMusic}
                        />
                      </div>
                    </Wedding1WhiteSection>
                  </Wedding1RevealBlock>
                )}
                <Wedding1RevealBlock>
                  <Wedding1WhiteSection>
                    <FooterSection content={content} />
                  </Wedding1WhiteSection>
                </Wedding1RevealBlock>
              </InvitationReveal>
            </div>
          )}
        </div>
      </TemplateBackground>
    </TemplateSpacingProvider>
  );
};
