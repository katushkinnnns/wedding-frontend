import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import styled, { keyframes } from 'styled-components';
import { maritimeEnvelopeTitle, maritimeOpenBackground } from '@/templates/wedding2/theme';

export type OpenPhase = 'hidden' | 'appearing' | 'glowing' | 'opening' | 'open';

type Wedding2MaritimeEnvelopeProps = {
  phase: OpenPhase;
  children?: ReactNode;
};

const WIDTH = 252;
const BODY_H = 118;
const OPEN_FLAP_H = 62;
const HINGE_Y = OPEN_FLAP_H;

const { envelopeLight, envelopeMid, envelopeDeep, envelopeInner, envelopeFold } =
  maritimeOpenBackground;

const paperSheen = `
  linear-gradient(
    125deg,
    rgba(255, 255, 255, 0.42) 0%,
    rgba(255, 255, 255, 0.1) 30%,
    transparent 55%,
    rgba(140, 175, 195, 0.05) 100%
  )
`;

const pulse = keyframes`
  0%, 100% { filter: drop-shadow(0 10px 24px rgba(168, 200, 220, 0.2)); }
  50% { filter: drop-shadow(0 14px 30px rgba(168, 200, 220, 0.32)); }
`;

const Stage = styled.div`
  position: relative;
  width: min(${WIDTH}px, 78vw);
  height: ${BODY_H + OPEN_FLAP_H + 36}px;
  padding-top: 2.6rem;
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

const Halo = styled(motion.div)<{ $on: boolean }>`
  position: absolute;
  left: -10%;
  right: -10%;
  bottom: 2%;
  height: 58%;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(204, 228, 238, ${({ $on }) => ($on ? 0.38 : 0.16)}) 0%,
    transparent 72%
  );
  pointer-events: none;
`;

const Shell = styled(motion.div)<{ $glow: boolean }>`
  position: relative;
  width: 100%;
  height: ${BODY_H + OPEN_FLAP_H}px;
  perspective: 900px;
  animation: ${({ $glow }) => ($glow ? pulse : 'none')} 2.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const BackPanel = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${BODY_H}px;
  z-index: 1;
  border-radius: 3px;
  background:
    ${paperSheen},
    linear-gradient(175deg, ${envelopeMid} 0%, ${envelopeDeep} 48%, ${envelopeInner} 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -6px 14px rgba(140, 175, 195, 0.1);
`;

const OpenTopFlap = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: ${OPEN_FLAP_H}px;
  z-index: 2;
  background:
    ${paperSheen},
    linear-gradient(180deg, ${envelopeLight} 0%, ${envelopeMid} 58%, ${envelopeDeep} 100%);
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
`;

const ParchmentTrack = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 74%;
  height: ${BODY_H + 34}px;
  z-index: 3;
  transform: translateX(-50%);
  overflow: visible;
  pointer-events: none;
`;

const FrontLeft = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${BODY_H}px;
  z-index: 4;
  background:
    ${paperSheen},
    linear-gradient(148deg, ${envelopeFold} 0%, ${envelopeMid} 54%, ${envelopeDeep} 100%);
  clip-path: polygon(0 0, 0 100%, 50% 54%);
  pointer-events: none;
`;

const FrontRight = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${BODY_H}px;
  z-index: 4;
  background:
    ${paperSheen},
    linear-gradient(212deg, ${envelopeFold} 0%, ${envelopeMid} 54%, ${envelopeDeep} 100%);
  clip-path: polygon(100% 0, 100% 100%, 50% 54%);
  pointer-events: none;
`;

const MaritimeSealSvg = () => (
  <svg viewBox="0 0 64 64" aria-hidden xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="28" fill="#4a8fc4" />
    <circle cx="32" cy="32" r="28" fill="url(#w2SealShine)" />
    <circle cx="32" cy="32" r="23" fill="none" stroke="rgba(232,244,248,0.7)" strokeWidth="1.2" />
    <path
      d="M32 46c-7.8-5.3-13-9.7-13-15.4 0-4.8 3.7-8.5 8.5-8.5 2.1 0 3.6 0.6 4.5 1.8 0.9-1.2 2.4-1.8 4.5-1.8 4.8 0 8.5 3.7 8.5 8.5 0 5.7-5.2 10.1-13 15.4z"
      fill="rgba(248, 253, 255, 0.9)"
    />
    <defs>
      <radialGradient id="w2SealShine" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
        <stop offset="55%" stopColor="rgba(232,244,248,0.16)" />
        <stop offset="100%" stopColor="rgba(15,40,64,0.18)" />
      </radialGradient>
    </defs>
  </svg>
);

const EnvelopeTitle = styled(motion.p)`
  position: absolute;
  top: 38px;
  left: 50%;
  width: 118%;
  margin: 0;
  transform: translateX(-50%);
  font-family: var(--font-w2-display, 'Neucha', 'Comic Sans MS', cursive);
  font-size: clamp(0.56rem, 2.4vw, 0.68rem);
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: 0.11em;
  text-align: center;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 1px 4px rgba(15, 40, 64, 0.35);
  pointer-events: none;
  z-index: 20;
`;

const ClosedFlap = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  top: ${HINGE_Y - 1}px;
  height: 64px;
  z-index: 7;
  transform-origin: top center;
  background:
    ${paperSheen},
    linear-gradient(180deg, ${envelopeLight} 0%, ${envelopeMid} 52%, ${envelopeDeep} 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  box-shadow: 0 3px 8px rgba(160, 195, 215, 0.15);
`;

const WaxSeal = styled.div`
  position: absolute;
  left: 50%;
  top: 79%;
  width: 30px;
  height: 30px;
  transform: translate(-50%, -55%);
  filter: drop-shadow(0 2px 4px rgba(15, 40, 64, 0.22));

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

export const Wedding2MaritimeEnvelope = ({ phase, children }: Wedding2MaritimeEnvelopeProps) => {
  const visible = phase !== 'hidden';
  const glowing = phase === 'glowing' || phase === 'appearing';
  const opening = phase === 'opening' || phase === 'open';
  const showTitle = phase === 'appearing' || phase === 'glowing';

  return (
    <Stage>
      <EnvelopeTitle
        animate={{ opacity: showTitle ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
        aria-hidden={!showTitle}
      >
        {maritimeEnvelopeTitle}
      </EnvelopeTitle>

      <Halo
        $on={glowing || opening}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.94 }}
        transition={{ duration: 0.9 }}
      />

      <Shell
        $glow={glowing}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 18, scale: visible ? 1 : 0.94 }}
        transition={{ duration: 0.95, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <BackPanel />

        <OpenTopFlap
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 1 : 0 }}
          transition={{ duration: 0.5, delay: opening ? 0.15 : 0 }}
        />

        <ParchmentTrack>{children}</ParchmentTrack>

        <FrontLeft />
        <FrontRight />

        <ClosedFlap
          animate={{
            rotateX: opening ? -168 : 0,
            opacity: opening ? 0 : 1,
          }}
          transition={{ duration: 1, ease: [0.33, 0.86, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <WaxSeal aria-hidden>
            <MaritimeSealSvg />
          </WaxSeal>
        </ClosedFlap>
      </Shell>
    </Stage>
  );
};
