import { useState } from 'react';

import { AnimatePresence } from 'framer-motion';

import styled from 'styled-components';

import '@/templates/wedding2/wedding2Fonts.css';

import type { Site } from '@/lib/schemas';

import { normalizeSiteContent } from '@/lib/siteContent';

import { InvitationReveal } from '@/components/InvitationReveal';

import { MusicControlSection } from '@/sections/MusicControlSection';

import { FooterSection } from '@/sections/FooterSection';

import { Wedding2Shell } from '@/templates/wedding2/components/Wedding2Ui';

import { Wedding2Reveal } from '@/templates/wedding2/components/Wedding2Reveal';

import { Wedding2OpenScreen } from '@/templates/wedding2/components/Wedding2OpenScreen';

import { Wedding2CoastalStrip } from '@/templates/wedding2/components/Wedding2CoastalStrip';
import { Wedding2CoastalInitials } from '@/templates/wedding2/components/Wedding2CoastalInitials';

import { Wedding2InvitationSection } from '@/templates/wedding2/sections/Wedding2InvitationSection';

import { Wedding2DateSection } from '@/templates/wedding2/sections/Wedding2DateSection';

import { Wedding2TimingSection } from '@/templates/wedding2/sections/Wedding2TimingSection';

import { Wedding2DressCodeSection } from '@/templates/wedding2/sections/Wedding2DressCodeSection';

import { Wedding2LocationsSection } from '@/templates/wedding2/sections/Wedding2LocationsSection';

import { Wedding2WishesSection } from '@/templates/wedding2/sections/Wedding2WishesSection';

import { Wedding2RsvpSection } from '@/templates/wedding2/sections/Wedding2RsvpSection';

import { Wedding2CountdownSection } from '@/templates/wedding2/sections/Wedding2CountdownSection';

import { W2_ASSETS } from '@/templates/wedding2/assets';

import { maritimeOpenBackground } from '@/templates/wedding2/theme';

import {

  TemplateSpacingProvider,

  wedding1Spacing,

} from '@/templates/TemplateSpacingContext';



type Wedding2TemplateProps = {

  site: Site;

  isPlaying: boolean;

  isMuted: boolean;

  canPlayMusic: boolean;

  onPlayMusic?: () => void;

  onToggleMusic: () => void;

  onMuteToggle: () => void;

};



const PageRoot = styled.div<{ $showCoastal: boolean }>`
  position: relative;
  min-height: 100dvh;
  background-color: ${({ $showCoastal }) =>
    $showCoastal ? maritimeOpenBackground.sky : '#ffffff'};
  overflow: ${({ $showCoastal }) => ($showCoastal ? 'hidden' : 'visible')};
  height: ${({ $showCoastal }) => ($showCoastal ? '100dvh' : 'auto')};

  ${({ $showCoastal }) =>
    $showCoastal
      ? `
    background-image: url(${W2_ASSETS.envelopeBg});
    background-size: cover;
    background-position: center 38%;
    background-repeat: no-repeat;
    background-attachment: fixed;
  `
      : ''}
`;

const MetaBlock = styled.div`
  padding: 2rem 1.5rem 2.5rem;
  background: #ffffff;
`;



export const Wedding2Template = ({

  site,

  isPlaying,

  canPlayMusic,

  onPlayMusic,

  onToggleMusic,

}: Wedding2TemplateProps) => {

  const content = normalizeSiteContent(site.content);

  const [isInvitationOpened, setIsInvitationOpened] = useState(false);



  const handleOpen = () => {

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    setIsInvitationOpened(true);

  };



  return (

    <TemplateSpacingProvider value={wedding1Spacing}>

      <PageRoot className="wedding2-theme" $showCoastal={!isInvitationOpened}>

        <Wedding2Shell $transparent={!isInvitationOpened}>

          <AnimatePresence>

            {!isInvitationOpened && (

              <Wedding2OpenScreen

                key="wedding2-envelope-gate"

                content={content}

                canPlayMusic={canPlayMusic}

                onPlayMusic={onPlayMusic}

                onOpen={handleOpen}

              />

            )}

          </AnimatePresence>



          {isInvitationOpened ? (

            <InvitationReveal>

              <Wedding2CoastalStrip variant="top">
                <Wedding2CoastalInitials coupleNames={content.coupleNames} />
              </Wedding2CoastalStrip>



              <Wedding2Reveal>

                <Wedding2InvitationSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2DateSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2TimingSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2DressCodeSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2LocationsSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2WishesSection content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2RsvpSection slug={site.slug} content={content} />

              </Wedding2Reveal>

              <Wedding2Reveal>

                <Wedding2CountdownSection content={content} />

              </Wedding2Reveal>

              {content.audio.showControl ? (

                <Wedding2Reveal>

                  <MetaBlock>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>

                      <MusicControlSection

                        content={content}

                        isPlaying={isPlaying}

                        canPlay={canPlayMusic}

                        onToggleMusic={onToggleMusic}

                      />

                    </div>

                  </MetaBlock>

                </Wedding2Reveal>

              ) : null}

              <Wedding2Reveal>

                <MetaBlock>

                  <FooterSection content={content} />

                </MetaBlock>

              </Wedding2Reveal>

            </InvitationReveal>

          ) : null}

        </Wedding2Shell>

      </PageRoot>

    </TemplateSpacingProvider>

  );

};

