import { startTransition, useCallback, useLayoutEffect, useState } from 'react';
import '@/templates/evening/eveningFonts.css';
import type { Site } from '@/lib/schemas';
import { normalizeSiteContent } from '@/lib/siteContent';
import { TemplateBackground } from '@/components/TemplateBackground';
import { InvitationReveal } from '@/components/InvitationReveal';
import { EveningRevealBlock } from '@/templates/evening/components/EveningRevealBlock';
import { EveningOpenScreen } from '@/templates/evening/components/EveningOpenScreen';
import { EveningHeroSection } from '@/templates/evening/sections/EveningHeroSection';
import { EveningGreetingSection } from '@/templates/evening/sections/EveningGreetingSection';
import { EveningCalendarSection } from '@/templates/evening/sections/EveningCalendarSection';
import { EveningTimingSection } from '@/templates/evening/sections/EveningTimingSection';
import { EveningLocationsSection } from '@/templates/evening/sections/EveningLocationsSection';
import { EveningDressCodeSection } from '@/templates/evening/sections/EveningDressCodeSection';
import { EveningDetailsSection } from '@/templates/evening/sections/EveningDetailsSection';
import { EveningRsvpSection } from '@/templates/evening/sections/EveningRsvpSection';
import { EveningContactsSection } from '@/templates/evening/sections/EveningContactsSection';
import { EveningCountdownSection } from '@/templates/evening/sections/EveningCountdownSection';
import { EveningFarewellSection } from '@/templates/evening/sections/EveningFarewellSection';
import { EveningSignatureSection } from '@/templates/evening/sections/EveningSignatureSection';
import {
  TemplateSpacingProvider,
  eveningSpacing,
} from '@/templates/TemplateSpacingContext';

type EveningTemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

type OpenPhase = 'idle' | 'opening' | 'done';

const EveningBelowFold = ({
  site,
  content,
  isPlaying,
  canPlayMusic,
  onToggleMusic,
}: {
  site: Site;
  content: ReturnType<typeof normalizeSiteContent>;
  isPlaying: boolean;
  canPlayMusic: boolean;
  onToggleMusic: () => void;
}) => (
  <>
    <EveningGreetingSection content={content} />
    <EveningRevealBlock>
      <EveningCalendarSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningTimingSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningLocationsSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningDressCodeSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningDetailsSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningRsvpSection slug={site.slug} content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningContactsSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningCountdownSection content={content} />
    </EveningRevealBlock>
    <EveningRevealBlock>
      <EveningFarewellSection />
      <EveningSignatureSection
        content={content}
        tone={content.audio.showControl ? 'red' : 'black'}
        musicControl={
          content.audio.showControl
            ? {
                isPlaying,
                canPlay: canPlayMusic,
                onToggleMusic,
              }
            : undefined
        }
      />
    </EveningRevealBlock>
  </>
);

export const EveningTemplate = ({
  site,
  isPlaying,
  canPlayMusic,
  onPlayMusic,
  onToggleMusic,
}: EveningTemplateProps) => {
  const content = normalizeSiteContent(site.content);
  const [openPhase, setOpenPhase] = useState<OpenPhase>('idle');

  const isIdle = openPhase === 'idle';
  const isContentReady = openPhase !== 'idle';
  const showOpenScreen = openPhase !== 'done';

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.documentElement.style.touchAction = '';
    document.body.style.touchAction = '';
  }, []);

  const lockScroll = useCallback(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.touchAction = 'none';
    document.body.style.touchAction = 'none';
    window.scrollTo(0, 0);
  }, []);

  /** Сразу после клика — скролл свободен, контент можно листать */
  const handleOpeningStart = useCallback(() => {
    unlockScroll();
    window.scrollTo(0, 0);
    startTransition(() => setOpenPhase('opening'));
  }, [unlockScroll]);

  const handleOpenComplete = useCallback(() => {
    setOpenPhase('done');
  }, []);

  useLayoutEffect(() => {
    if (isIdle) {
      lockScroll();
      return () => unlockScroll();
    }
    unlockScroll();
  }, [isIdle, lockScroll, unlockScroll]);

  return (
    <TemplateSpacingProvider value={eveningSpacing}>
      <TemplateBackground className="evening-theme overflow-x-hidden bg-eve-black">
        <div className="relative min-h-[100dvh] bg-eve-black">
          <InvitationReveal>
            <div
              className={isIdle ? 'pointer-events-none select-none' : undefined}
              aria-hidden={isIdle}
            >
              <EveningHeroSection content={content} />
            </div>

            {isContentReady ? (
              <EveningBelowFold
                site={site}
                content={content}
                isPlaying={isPlaying}
                canPlayMusic={canPlayMusic}
                onToggleMusic={onToggleMusic}
              />
            ) : null}
          </InvitationReveal>

          {showOpenScreen ? (
            <EveningOpenScreen
              content={content}
              canPlayMusic={canPlayMusic}
              onPlayMusic={onPlayMusic}
              onOpeningStart={handleOpeningStart}
              onOpen={handleOpenComplete}
            />
          ) : null}
        </div>
      </TemplateBackground>
    </TemplateSpacingProvider>
  );
};
