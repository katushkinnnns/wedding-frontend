import styled, { ThemeProvider, keyframes } from 'styled-components';
import type { ReactNode } from 'react';
import { mossTheme } from '@/templates/wedding2/theme';

const t = mossTheme;
const titleReveal = keyframes`
  from {
    opacity: 0;
    letter-spacing: 0.04em;
  }

  to {
    opacity: 1;
    letter-spacing: 0.02em;
  }
`;

const Shell = styled.div<{ $transparent?: boolean }>`
  position: relative;
  min-height: 100dvh;
  max-height: ${({ $transparent }) => ($transparent ? '100dvh' : 'none')};
  margin: 0 auto;
  max-width: ${t.maxWidth};
  background: ${({ $transparent }) => ($transparent ? 'transparent' : '#ffffff')};
  color: ${t.colors.ink};
  overflow-x: hidden;
  overflow-y: ${({ $transparent }) => ($transparent ? 'hidden' : 'visible')};
`;

type Wedding2ShellProps = {
  children: ReactNode;
  $transparent?: boolean;
};

export const Wedding2Shell = ({ children, $transparent }: Wedding2ShellProps) => (
  <ThemeProvider theme={mossTheme}>
    <Shell $transparent={$transparent}>{children}</Shell>
  </ThemeProvider>
);

export const Section = styled.section<{
  $tone?: 'pearl' | 'mist' | 'moss' | 'deep' | 'gentle' | 'sand';
}>`
  position: relative;
  padding: clamp(3.5rem, 10vw, 5rem) 1.5rem;
  background: ${({ $tone = 'gentle' }) => {
    if ($tone === 'moss') return t.colors.moss;
    if ($tone === 'deep') return t.colors.deep;
    return '#ffffff';
  }};
  color: ${({ $tone = 'gentle' }) =>
    $tone === 'moss' || $tone === 'deep' ? t.colors.pearl : t.colors.ink};
`;

export const SectionTitle = styled.h2<{ $light?: boolean }>`
  margin: 0 0 1.75rem;
  padding: 0.2rem 0.35rem;
  font-family: ${t.fonts.display};
  font-size: clamp(1.85rem, 7vw, 2.55rem);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 0.02em;
  text-transform: none;
  text-align: center;
  color: ${({ $light }) => ($light ? t.colors.pearl : t.colors.mossDeep)};
  text-shadow: ${({ $light }) =>
    $light
      ? '0 -1px 0 rgba(255, 255, 255, 0.4), 0 1px 0 rgba(15, 40, 64, 0.22), 0 2px 3px rgba(15, 40, 64, 0.22)'
      : '0 -1px 0 rgba(255, 255, 255, 0.95), 0 1px 0 rgba(15, 40, 64, 0.22), 0 2px 3px rgba(15, 40, 64, 0.08)'};
  animation: ${titleReveal} 0.75s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Lead = styled.p<{ $light?: boolean }>`
  margin: 0 auto 2rem;
  max-width: 22rem;
  font-family: ${t.fonts.body};
  font-size: 0.95rem;
  font-weight: 300;
  line-height: 1.7;
  text-align: center;
  color: ${({ $light }) => ($light ? 'rgba(244, 245, 241, 0.78)' : t.colors.muted)};
`;
