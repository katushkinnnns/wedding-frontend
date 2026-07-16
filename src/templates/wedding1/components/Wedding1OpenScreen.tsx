import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { Wedding1Bird } from '@/templates/wedding1/components/Wedding1Bird';
import { W1_ASSETS } from '@/templates/wedding1/assets';
import { getWedding1CoupleInitialsLabel } from '@/templates/wedding1/theme';

type Wedding1OpenScreenProps = {
  content: SiteContent;
  canPlayMusic: boolean;
  onPlayMusic?: () => void;
  onOpen: () => void;
};

const stampPulse = keyframes`
  0%,
  100% {
    transform: scale(1);
    filter: drop-shadow(0 8px 16px rgba(110, 146, 202, 0.22));
  }
  50% {
    transform: scale(1.06);
    filter: drop-shadow(0 12px 24px rgba(110, 146, 202, 0.4));
  }
`;

const auraPulse = keyframes`
  0%,
  100% {
    opacity: 0.28;
    transform: scale(0.92);
  }
  50% {
    opacity: 0.55;
    transform: scale(1.08);
  }
`;

const OpenRoot = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 240;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background:
    radial-gradient(ellipse 90% 55% at 50% 0%, rgba(193, 219, 232, 0.45) 0%, rgba(255, 255, 255, 0) 70%),
    linear-gradient(180deg, #f7fafc 0%, #ffffff 42%, #ffffff 100%);
`;

const OpenColumn = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 600px;
  height: 100%;
  margin-inline: auto;
  overflow: hidden;
`;

const SoftSky = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 0;
  width: min(120%, 520px);
  height: 42%;
  transform: translateX(-50%);
  background-image: url(${W1_ASSETS.lettersBg});
  background-size: cover;
  background-position: center top;
  background-repeat: no-repeat;
  opacity: 0.22;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 100%);
  -webkit-mask-image: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.35) 55%,
    transparent 100%
  );
  pointer-events: none;
`;

const SoftCloud = styled.img`
  position: absolute;
  top: 8%;
  right: -8%;
  z-index: 1;
  width: min(52%, 220px);
  opacity: 0.55;
  pointer-events: none;
  user-select: none;
`;

const SoftCloudLeft = styled(SoftCloud)`
  top: 18%;
  right: auto;
  left: -10%;
  width: min(44%, 180px);
  opacity: 0.4;
  transform: scaleX(-1);
`;

const OpenScene = styled.div`
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1;
  min-height: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: max(3.5rem, calc(env(safe-area-inset-top, 0px) + 2rem)) 1.25rem
    max(2rem, env(safe-area-inset-bottom, 0px));
`;

const OpenContent = styled(motion.div)`
  position: relative;
  z-index: 10;
  display: flex;
  width: min(100%, 300px);
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const InitialsSlot = styled(motion.div)`
  position: absolute;
  top: max(1.75rem, calc(env(safe-area-inset-top, 0px) + 1rem));
  left: 0;
  right: 0;
  z-index: 40;
  display: flex;
  justify-content: center;
  pointer-events: none;
`;

const InitialsLabel = styled.p`
  margin: 0;
  font-family: 'Emilys Candy', cursive;
  font-size: clamp(4.5rem, 18vw, 6rem);
  line-height: 0.95;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: #c1dbe8;
  background-color: #c1dbe8;
  background-image:
    linear-gradient(#c1dbe8, #c1dbe8),
    url(${W1_ASSETS.lettersBg});
  background-size: cover;
  background-position: center 40%;
  background-repeat: no-repeat;
  background-blend-mode: multiply;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const AccentLine = styled(motion.div)`
  width: 48px;
  height: 1px;
  margin: 1.35rem 0 1.1rem;
  background: linear-gradient(90deg, transparent, #6e92ca, transparent);
`;

const TitleBlock = styled(motion.div)`
  font-family: var(--font-w1-heading, 'Elms Sans', system-ui, sans-serif);
  font-size: clamp(0.95rem, 3.6vw, 1.05rem);
  font-weight: 500;
  line-height: 1.45;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(26, 36, 51, 0.72);
`;

const TitleLine = styled.p`
  position: relative;
  margin: 0;
`;

const OpenButton = styled(motion.button)`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2.75rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: none;
  }

  &:focus-visible .stamp-aura {
    opacity: 0.7;
    box-shadow: 0 0 0 2px rgba(110, 146, 202, 0.45);
  }
`;

const StampWrap = styled.span`
  position: relative;
  display: grid;
  place-items: center;
  width: 132px;
  height: 132px;
`;

const StampAura = styled.span`
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(193, 219, 232, 0.65) 0%, rgba(193, 219, 232, 0) 70%);
  animation: ${auraPulse} 1.9s ease-in-out infinite;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.35;
  }
`;

const StampImage = styled.img`
  position: relative;
  z-index: 1;
  width: 112px;
  height: 112px;
  object-fit: contain;
  animation: ${stampPulse} 1.8s ease-in-out infinite;
  transition: transform 0.3s ease;

  ${OpenButton}:hover & {
    animation-play-state: paused;
    transform: scale(1.04);
  }

  ${OpenButton}:active & {
    animation-play-state: paused;
    transform: scale(0.96);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const PromptText = styled.span`
  margin-top: 0.85rem;
  max-width: 140px;
  font-family: var(--font-w1-body, 'Nunito', system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0.02em;
  color: rgba(26, 36, 51, 0.55);
`;

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] as const },
  },
};

const preloadOpenScreenAssets = () => {
  [W1_ASSETS.lettersBg, W1_ASSETS.waxStamp, W1_ASSETS.cloud].forEach((src) => {
    const image = new Image();
    image.src = src;
  });
};

export const Wedding1OpenScreen = ({
  content,
  canPlayMusic,
  onPlayMusic,
  onOpen,
}: Wedding1OpenScreenProps) => {
  const prompt = content.classicLayout.openScreenPrompt || 'нажмите, чтобы открыть';
  const initialsLabel = getWedding1CoupleInitialsLabel(content.coupleNames);
  const sceneRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLParagraphElement>(null);
  const [isLandingReady, setIsLandingReady] = useState(false);

  useEffect(() => {
    preloadOpenScreenAssets();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Запасной старт, если onAnimationComplete не сработал
    const readyFallback = window.setTimeout(() => {
      setIsLandingReady(true);
    }, 1200);

    return () => {
      window.clearTimeout(readyFallback);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleOpen = () => {
    if (canPlayMusic) {
      onPlayMusic?.();
    }
    onOpen();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  const handleContentAnimationComplete = () => {
    setIsLandingReady(true);
  };

  return (
    <OpenRoot
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      aria-label="Экран открытия приглашения"
    >
      <OpenColumn>
        <OpenScene ref={sceneRef}>
          <SoftSky aria-hidden />
          <SoftCloud src={W1_ASSETS.cloud} alt="" aria-hidden draggable={false} />
          <SoftCloudLeft src={W1_ASSETS.cloud} alt="" aria-hidden draggable={false} />
          <Wedding1Bird
            landingTargetRef={landingRef}
            containerRef={sceneRef}
            isLandingReady={isLandingReady}
          />

          {initialsLabel ? (
            <InitialsSlot variants={itemVariants} initial="hidden" animate="visible">
              <InitialsLabel aria-label={`Инициалы пары: ${initialsLabel}`}>
                {initialsLabel}
              </InitialsLabel>
            </InitialsSlot>
          ) : null}

          <OpenContent
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            onAnimationComplete={handleContentAnimationComplete}
          >
            <AccentLine variants={itemVariants} aria-hidden />

            <TitleBlock variants={itemVariants}>
              <TitleLine ref={landingRef} data-bird-landing="invitation">
                Приглашение
              </TitleLine>
              <TitleLine>на свадьбу</TitleLine>
            </TitleBlock>

            <OpenButton
              type="button"
              variants={itemVariants}
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
              aria-label="Открыть приглашение"
              tabIndex={0}
              whileTap={{ scale: 0.98 }}
            >
              <StampWrap>
                <StampAura className="stamp-aura" aria-hidden />
                <StampImage
                  src={W1_ASSETS.waxStamp}
                  alt=""
                  loading="eager"
                  draggable={false}
                />
              </StampWrap>
              <PromptText>{prompt}</PromptText>
            </OpenButton>
          </OpenContent>
        </OpenScene>
      </OpenColumn>
    </OpenRoot>
  );
};
