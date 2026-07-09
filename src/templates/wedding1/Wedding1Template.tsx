import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Site } from '@/lib/schemas';
import { normalizeSiteContent } from '@/lib/siteContent';
import { TemplateBackground } from '@/components/TemplateBackground';
import { InvitationReveal, RevealBlock } from '@/components/InvitationReveal';
import { MusicControlSection } from '@/sections/MusicControlSection';
import { FooterSection } from '@/sections/FooterSection';
import { Wedding1HeroSection } from '@/templates/wedding1/sections/Wedding1HeroSection';
import { Wedding1LocationsSection } from '@/templates/wedding1/sections/Wedding1LocationsSection';
import { Wedding1TimingSection } from '@/templates/wedding1/sections/Wedding1TimingSection';
import { Wedding1DressCodeSection } from '@/templates/wedding1/sections/Wedding1DressCodeSection';
import { Wedding1RsvpSection } from '@/templates/wedding1/sections/Wedding1RsvpSection';
import { Wedding1FaqSection } from '@/templates/wedding1/sections/Wedding1FaqSection';
import {
  TemplateSpacingProvider,
  wedding1Spacing,
} from '@/templates/TemplateSpacingContext';
import { cn } from '@/lib/utils';

type Wedding1TemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

export const Wedding1Template = ({
  site,
  isPlaying,
  canPlayMusic,
  onToggleMusic,
}: Wedding1TemplateProps) => {
  const content = normalizeSiteContent(site.content);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);

  return (
    <TemplateSpacingProvider value={wedding1Spacing}>
      <TemplateBackground
        backgroundImageUrl={content.backgroundImageUrl}
        className="wedding1-theme bg-white"
      >
        <div className="relative min-h-screen">
          <AnimatePresence>
            {!isInvitationOpened && (
              <Wedding1HeroSection
                key="open-screen"
                content={content}
                isOpen={isInvitationOpened}
                onOpen={() => setIsInvitationOpened(true)}
              />
            )}
          </AnimatePresence>

          <div
            className={cn(
              'mx-auto min-h-screen max-w-[600px] border-x border-black/5 bg-white transition-all duration-700',
              isInvitationOpened
                ? 'opacity-100 translate-y-0'
                : 'pointer-events-none opacity-0 translate-y-4'
            )}
          >
            {isInvitationOpened && (
              <InvitationReveal>
                <RevealBlock>
                  <Wedding1HeroSection
                    content={content}
                    isOpen={isInvitationOpened}
                    onOpen={() => setIsInvitationOpened(true)}
                  />
                </RevealBlock>
                <RevealBlock>
                  <Wedding1LocationsSection content={content} />
                </RevealBlock>
                <RevealBlock>
                  <Wedding1TimingSection content={content} />
                </RevealBlock>
                <RevealBlock>
                  <Wedding1DressCodeSection content={content} />
                </RevealBlock>
                <RevealBlock>
                  <Wedding1RsvpSection slug={site.slug} content={content} />
                </RevealBlock>
                <RevealBlock>
                  <Wedding1FaqSection />
                </RevealBlock>
                {content.audio.showControl && (
                  <RevealBlock>
                    <div className="flex justify-center py-8">
                      <MusicControlSection
                        content={content}
                        isPlaying={isPlaying}
                        canPlay={canPlayMusic}
                        onToggleMusic={onToggleMusic}
                      />
                    </div>
                  </RevealBlock>
                )}
                <RevealBlock>
                  <FooterSection content={content} />
                </RevealBlock>
              </InvitationReveal>
            )}
          </div>
        </div>
      </TemplateBackground>
    </TemplateSpacingProvider>
  );
};
