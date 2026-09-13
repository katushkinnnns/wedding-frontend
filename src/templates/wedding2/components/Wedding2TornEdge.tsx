import styled from 'styled-components';
import { maritimeOpenBackground } from '@/templates/wedding2/theme';

type Wedding2TornEdgeProps = {
  position?: 'top' | 'bottom';
  $fill?: string;
};

/**
 * Мягкая длинная волна снизу фото (заливка снизу, край сверху).
 * Кубические кривые Безье — плавный синусоидальный силуэт.
 */
const BOTTOM_WAVE_PATH =
  'M0 64 L0 28 C180 8 300 52 480 32 C660 12 780 52 960 28 C1140 4 1260 48 1440 28 L1440 64 Z';

/** Зеркальная мягкая волна сверху фото */
const TOP_WAVE_PATH =
  'M0 0 L0 36 C180 56 300 12 480 32 C660 52 780 12 960 36 C1140 60 1260 16 1440 36 L1440 0 Z';

const EdgeSvg = styled.svg<{ $position: 'top' | 'bottom' }>`
  pointer-events: none;
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  width: 100%;
  height: 3.25rem;
  z-index: 3;
  ${({ $position }) =>
    $position === 'bottom'
      ? `
    bottom: 0;
  `
      : `
    top: 0;
  `}
`;

export const Wedding2TornEdge = ({
  position = 'top',
  $fill = maritimeOpenBackground.sky,
}: Wedding2TornEdgeProps) => (
  <EdgeSvg
    $position={position}
    aria-hidden
    viewBox="0 0 1440 64"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={position === 'top' ? TOP_WAVE_PATH : BOTTOM_WAVE_PATH} fill={$fill} />
  </EdgeSvg>
);
