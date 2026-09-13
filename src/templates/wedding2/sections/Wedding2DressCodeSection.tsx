import styled, { keyframes } from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import {
  Section,
  SectionTitle,
} from '@/templates/wedding2/components/Wedding2Ui';

type Wedding2DressCodeSectionProps = {
  content: SiteContent;
};

const DEFAULT_COLORS = ['#5f6f52', '#a68b5b', '#c5c1b5', '#2c3530', '#8a9a7a', '#d8d3c8'];

const swatchReveal = keyframes`
  from {
    opacity: 0;
    transform: translateX(-0.55rem) scale(0.88);
  }

  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
`;

const Palette = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: max-content;
  margin: 0 auto 1.75rem;
`;

const Swatch = styled.div<{ $color: string; $index: number }>`
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 2px solid rgba(28, 34, 30, 0.22);
  flex-shrink: 0;
  z-index: ${({ $index }) => $index + 1};
  opacity: 0;
  animation: ${swatchReveal} 0.5s ease forwards;
  animation-delay: ${({ $index }) => $index * 0.14}s;

  &:not(:first-child) {
    margin-left: -0.7rem;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

const softenHexColor = (hex: string) => {
  const normalized = hex.trim().replace('#', '');
  const full = normalized.length === 3
    ? normalized.split('').map((char) => char + char).join('')
    : normalized;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return hex;
  }

  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);

  // Смешиваем с белым (40%) для более нежного оттенка.
  const mix = (channel: number) => Math.round(channel * 0.6 + 255 * 0.4);
  const toHex = (channel: number) => channel.toString(16).padStart(2, '0');
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
};

const Text = styled.p`
  margin: 0 auto;
  max-width: 26rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.75;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;

export const Wedding2DressCodeSection = ({ content }: Wedding2DressCodeSectionProps) => {
  const colors = content.dressCode.colors?.length
    ? content.dressCode.colors.slice(0, 6)
    : [...DEFAULT_COLORS];
  while (colors.length < 6) {
    colors.push(DEFAULT_COLORS[colors.length] || '#5f6f52');
  }
  const softenedColors = colors.map(softenHexColor);

  const text =
    content.dressCode.text ||
    'Поддержите нас нарядами в палитре торжества — мягкие природные оттенки и спокойный силуэт.';

  return (
    <Section $tone="mist" aria-label="Дресс-код">
      <SectionTitle>Дресс-код</SectionTitle>
      <Palette>
        {softenedColors.map((color, index) => (
          <Swatch
            key={`${color}-${index}`}
            $color={color}
            $index={index}
            aria-label={`Цвет ${index + 1}`}
            title={color}
          />
        ))}
      </Palette>
      <Text>{text}</Text>
    </Section>
  );
};
