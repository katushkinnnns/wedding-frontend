import { useEffect, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import styled, { css, keyframes } from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useTypewriter } from '@/templates/wedding2/hooks/useTypewriter';
import {
  Wedding2MaritimeEnvelope,
  type OpenPhase,
} from '@/templates/wedding2/components/Wedding2MaritimeEnvelope';
import { W2_ASSETS } from '@/templates/wedding2/assets';
import { defaultMaritimeParchmentText, maritimeOpenBackground } from '@/templates/wedding2/theme';

type Wedding2OpenScreenProps = {
  content: SiteContent;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onOpen: () => void;
};

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

const Gate = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 200;
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 0 1.25rem max(1.25rem, env(safe-area-inset-bottom, 0px));
  pointer-events: auto;
  background-color: ${maritimeOpenBackground.sky};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: url(${W2_ASSETS.envelopeBg});
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
  }
`;

const EnvelopeDock = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin-bottom: clamp(33vh, 37vh, 41vh);
`;

const Parchment = styled(motion.article)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 14%;
  width: 100%;
  min-height: 108px;
  padding: 0.95rem 0.75rem 0.85rem;
  border-radius: 0;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(247, 241, 228, 0.98) 100%);
  border: 1px solid rgba(195, 173, 135, 0.22);
  box-shadow: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      repeating-linear-gradient(
        0deg,
        rgba(120, 95, 60, 0.03) 0px,
        rgba(120, 95, 60, 0.03) 1px,
        transparent 1px,
        transparent 7px
      );
    opacity: 0.6;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse at 50% 20%,
      rgba(255, 255, 255, 0.6) 0%,
      transparent 60%
    );
    opacity: 0.35;
    pointer-events: none;
  }
`;

const ParchmentBody = styled.div`
  display: grid;
  width: 100%;
  z-index: 1;
  padding: 0 0.15rem;

  > * {
    grid-area: 1 / 1;
  }
`;

const parchmentTypography = css`
  margin: 0;
  max-width: 100%;
  font-family: var(--font-w2-display, 'Neucha', 'Comic Sans MS', cursive);
  font-size: clamp(0.56rem, 2.05vw, 0.68rem);
  font-weight: 400;
  font-style: italic;
  line-height: 1.52;
  letter-spacing: 0.025em;
  text-align: center;
  white-space: pre-wrap;
  word-break: break-word;
`;

const ParchmentGhost = styled.p`
  ${parchmentTypography}
  visibility: hidden;
  user-select: none;
  pointer-events: none;
`;

const ParchmentText = styled.p`
  ${parchmentTypography}
  margin: 0;
  color: #3d342c;
`;

const Cursor = styled.span<{ $visible: boolean }>`
  display: inline-block;
  width: 1px;
  height: 1em;
  margin-left: 1px;
  vertical-align: text-bottom;
  background: #3d342c;
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  animation: ${({ $visible }) => ($visible ? blink : 'none')} 0.9s step-end infinite;
`;

const FooterActions = styled.div`
  position: absolute;
  left: 50%;
  bottom: max(1.25rem, env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  width: min(100%, 600px);
  padding: 0 1.25rem;
`;

const ActionSlot = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 2.85rem;
`;

const ContinueButton = styled(motion.button)`
  position: absolute;
  padding: 0.82rem 1.55rem;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(8px);
  font-family: var(--font-w2-body, 'Sora', system-ui, sans-serif);
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #3d4f5f;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: rgba(255, 255, 255, 0.94);
  }

  &:focus-visible {
    outline: 2px solid ${maritimeOpenBackground.gold};
    outline-offset: 3px;
  }

  &:disabled {
    cursor: default;
    pointer-events: none;
  }
`;

const APPEAR_MS = 800;
const GLOW_MS = 1800;
const OPEN_MS = 1000;
const PARCHMENT_PAUSE_MS = 700;
const PARCHMENT_SLIDE_MS = 1100;
const TYPE_SPEED_MS = 38;

export const Wedding2OpenScreen = ({
  content,
  canPlayMusic,
  onPlayMusic,
  onOpen,
}: Wedding2OpenScreenProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const parchmentText = defaultMaritimeParchmentText;
  const continueLabel = content.classicLayout.openButtonLabel || 'Читать приглашение';

  const [phase, setPhase] = useState<OpenPhase>('hidden');
  const [showParchment, setShowParchment] = useState(false);
  const [typingActive, setTypingActive] = useState(false);

  const { displayed, isComplete } = useTypewriter(parchmentText, typingActive, {
    speedMs: prefersReducedMotion ? 0 : TYPE_SPEED_MS,
    startDelayMs: prefersReducedMotion ? 0 : 200,
  });

  const canContinue = showParchment && (prefersReducedMotion || isComplete);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quick = window.setTimeout(() => {
        setPhase('open');
        setShowParchment(true);
        setTypingActive(true);
      }, 300);
      return () => window.clearTimeout(quick);
    }

    const appearTimer = window.setTimeout(() => setPhase('appearing'), 100);
    const glowTimer = window.setTimeout(() => setPhase('glowing'), APPEAR_MS);
    const openTimer = window.setTimeout(() => setPhase('opening'), APPEAR_MS + GLOW_MS);
    const parchmentTimer = window.setTimeout(() => {
      setPhase('open');
      setShowParchment(true);
    }, APPEAR_MS + GLOW_MS + OPEN_MS + PARCHMENT_PAUSE_MS);
    const typeTimer = window.setTimeout(
      () => setTypingActive(true),
      APPEAR_MS + GLOW_MS + OPEN_MS + PARCHMENT_PAUSE_MS + PARCHMENT_SLIDE_MS + 200,
    );

    return () => {
      window.clearTimeout(appearTimer);
      window.clearTimeout(glowTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(parchmentTimer);
      window.clearTimeout(typeTimer);
    };
  }, [prefersReducedMotion]);

  const handleContinue = () => {
    if (!canContinue) return;
    if (canPlayMusic) onPlayMusic?.();
    onOpen();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!canContinue) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleContinue();
    }
  };

  return (
    <Gate
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      aria-label="Морской конверт с приглашением"
    >
      <EnvelopeDock>
        <Wedding2MaritimeEnvelope phase={phase}>
          {showParchment ? (
            <Parchment
              initial={{ y: '66%', opacity: 0 }}
              animate={{ y: '-36%', opacity: 1 }}
              transition={{ duration: PARCHMENT_SLIDE_MS / 1000, ease: [0.22, 0.61, 0.36, 1] }}
              aria-live="off"
            >
              <ParchmentBody>
                <ParchmentGhost aria-hidden>{parchmentText}</ParchmentGhost>
                <ParchmentText aria-live="polite">
                  {displayed}
                  <Cursor $visible={!isComplete && !prefersReducedMotion} aria-hidden />
                </ParchmentText>
              </ParchmentBody>
            </Parchment>
          ) : null}
        </Wedding2MaritimeEnvelope>
      </EnvelopeDock>

      <FooterActions>
        <ActionSlot>
          <ContinueButton
            type="button"
            onClick={handleContinue}
            onKeyDown={handleKeyDown}
            aria-label={continueLabel}
            tabIndex={canContinue ? 0 : -1}
            disabled={!canContinue}
            animate={{ opacity: canContinue ? 1 : 0, y: canContinue ? 0 : 6 }}
            transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {continueLabel}
          </ContinueButton>
        </ActionSlot>
      </FooterActions>
    </Gate>
  );
};
