import styled, { css, keyframes } from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { Section } from '@/templates/wedding2/components/Wedding2Ui';
import { W2_ASSETS } from '@/templates/wedding2/assets';
import {
  defaultMossInvitationText,
  legacyMossInvitationSnippets,
  legacyMossInvitationTexts,
} from '@/templates/wedding2/theme';

type Wedding2InvitationSectionProps = {
  content: SiteContent;
};

/** Кастомное сердце из SVG (векторный силуэт) */
const INVITE_HEART_PATH =
  'M5264 8420 c-267 -70 -523 -269 -696 -540 -259 -409 -412 -981 -494 ' +
  '-1850 l-7 -75 -15 35 c-129 288 -264 497 -446 688 -448 469 -1038 669 -1434 ' +
  '487 -141 -65 -245 -206 -273 -368 -32 -189 24 -517 137 -805 185 -471 503 ' +
  '-924 1364 -1937 263 -309 416 -494 537 -650 137 -177 273 -367 273 -382 0 -7 ' +
  '-64 -149 -141 -315 -261 -560 -383 -833 -480 -1076 -39 -96 -47 -126 -39 -142 ' +
  '20 -37 75 -34 112 6 9 11 35 66 58 124 64 160 200 457 392 855 95 198 180 375 ' +
  '189 394 l15 34 163 -189 c267 -310 373 -461 456 -654 35 -81 45 -95 67 -98 18 ' +
  '-2 35 7 58 29 29 29 32 37 27 76 -5 51 -69 187 -128 275 -50 75 -86 119 -238 ' +
  '293 -104 120 -274 333 -315 396 -16 26 -15 30 45 175 100 240 161 408 279 769 ' +
  '62 187 206 624 320 970 556 1680 650 2005 711 2470 24 186 29 498 10 610 -18 ' +
  '106 -58 217 -99 276 -41 59 -112 113 -170 129 -56 15 -159 11 -238 -10z m195 ' +
  '-147 c142 -71 194 -231 194 -598 0 -383 -73 -732 -288 -1365 -89 -261 -229 ' +
  '-683 -597 -1805 -115 -352 -234 -705 -264 -785 -59 -162 -199 -499 -211 -511 ' +
  '-4 -4 -50 51 -102 123 -192 266 -298 397 -731 902 -580 678 -788 945 -922 ' +
  '1186 -13 25 -35 63 -48 85 -84 147 -232 462 -292 620 -122 323 -162 596 -113 ' +
  '763 23 80 83 150 157 183 73 32 230 38 349 14 405 -82 774 -322 1048 -683 229 ' +
  '-302 389 -706 416 -1047 8 -109 12 -122 33 -127 28 -8 78 17 98 47 17 25 17 ' +
  '36 4 149 -17 146 -16 188 10 476 55 602 117 932 245 1308 169 499 323 754 574 ' +
  '954 178 142 311 176 440 111z';

const InvitationSection = styled(Section)`
  position: relative;
  overflow: visible;
  padding-bottom: 1.25rem;
`;

const FountainDecor = styled.img`
  position: absolute;
  left: -0.1rem;
  top: calc(100% - 1.1rem);
  z-index: 0;
  width: clamp(6.75rem, 34vw, 10rem);
  height: auto;
  object-fit: contain;
  pointer-events: none;
  user-select: none;

  @media (max-width: 380px) {
    left: -0.45rem;
    width: clamp(5.75rem, 40vw, 8.25rem);
  }
`;

const normalizeInvitationLine = (line: string) => line.replace(/\s+/g, ' ').trim();

const isSameInvitation = (left: string[], right: readonly string[]) =>
  left.length === right.length &&
  left.every((line, index) => normalizeInvitationLine(line) === normalizeInvitationLine(right[index]));

const isLegacyInvitation = (lines: string[]) => {
  if (legacyMossInvitationTexts.some((legacy) => isSameInvitation(lines, legacy))) {
    return true;
  }

  const joined = lines.map(normalizeInvitationLine).join(' ');
  return legacyMossInvitationSnippets.some((snippet) => joined.includes(snippet));
};

const resolveInvitationLines = (content: SiteContent) => {
  if (content.invitationText.length === 0 || isLegacyInvitation(content.invitationText)) {
    return [...defaultMossInvitationText];
  }

  return content.invitationText;
};

const softIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.35rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const parseInvitationTitle = (title: string) => {
  const normalized = title.replace(/\s+/g, ' ').trim();
  const splitIndex = normalized.toLowerCase().indexOf(' и ');

  if (splitIndex === -1) {
    return {
      primary: normalized.replace(/[!?.…]+$/u, '').toLocaleUpperCase('ru-RU'),
      secondary: 'и близкие' as string | null,
    };
  }

  const primary = normalized.slice(0, splitIndex).trim();
  let secondary = normalized.slice(splitIndex + 3).trim().replace(/[!?.…]+$/u, '');

  // Старые варианты «и друзья» → «и близкие»
  if (/^друзья!?$/iu.test(secondary) || secondary.toLowerCase() === 'друзья') {
    secondary = 'близкие';
  }

  return {
    primary: primary.toLocaleUpperCase('ru-RU'),
    secondary: secondary ? `и ${secondary}` : 'и близкие',
  };
};

const TitleStage = styled.div`
  position: relative;
  z-index: 1;
  margin: 0 auto 1.5rem;
  max-width: 100%;
`;

const TitleBoard = styled.h2`
  position: relative;
  margin: 0;
  padding: 0.2rem 0.35rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: ${softIn} 0.75s ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const titleTextStyle = css`
  color: ${({ theme }) => theme.colors.mossDeep};
  text-shadow:
    0 -1px 0 rgba(255, 255, 255, 0.95),
    0 1px 0 rgba(15, 40, 64, 0.22),
    0 2px 3px rgba(15, 40, 64, 0.08);
`;

const TitlePrimaryRow = styled.span`
  position: relative;
  display: inline-block;
  max-width: 100%;
  padding-right: 0.5em;
`;

const TitlePrimary = styled.span`
  display: block;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.85rem, 7vw, 2.55rem);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  ${titleTextStyle}
`;

const TitleSecondary = styled.span`
  display: block;
  margin-top: -0.08em;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(2.35rem, 9.5vw, 3.45rem);
  font-weight: 400;
  line-height: 1;
  ${titleTextStyle}
`;

const TitleHeart = styled.svg`
  position: absolute;
  top: -1.2em;
  right: -1.2em;
  width: 1.65em;
  height: 1.65em;
  color: ${({ theme }) => theme.colors.mossDeep};
  transform: rotate(28deg);
  transform-origin: center;
  pointer-events: none;
  overflow: visible;
`;

const TitleHeartIcon = () => (
  <TitleHeart
    viewBox="0 0 874 875"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    focusable="false"
    role="presentation"
  >
    <g transform="translate(0,875) scale(0.1,-0.1)" fill="currentColor">
      <path
        d={INVITE_HEART_PATH}
        stroke="currentColor"
        strokeWidth="280"
        strokeLinejoin="round"
        strokeLinecap="round"
        paintOrder="stroke fill"
      />
    </g>
  </TitleHeart>
);

const Body = styled.div`
  position: relative;
  z-index: 1;
  max-width: 28rem;
  margin: 0 auto;
  text-align: justify;
  text-align-last: center;
`;

const Paragraph = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  font-weight: 300;
  line-height: 1.75;
  text-align: justify;
  text-align-last: center;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Wedding2InvitationSection = ({ content }: Wedding2InvitationSectionProps) => {
  const title = content.classicLayout.invitationTitle || 'Дорогие родные и близкие!';
  const { primary, secondary } = parseInvitationTitle(title);
  const paragraphs = resolveInvitationLines(content);

  return (
    <InvitationSection $tone="sand" aria-label="Приглашение на свадьбу">
      <TitleStage>
        <TitleBoard>
          <TitlePrimaryRow>
            <TitleHeartIcon />
            <TitlePrimary>{primary}</TitlePrimary>
          </TitlePrimaryRow>
          {secondary ? <TitleSecondary>{secondary}</TitleSecondary> : null}
        </TitleBoard>
      </TitleStage>
      <Body>
        <Paragraph>{paragraphs.join(' ')}</Paragraph>
      </Body>
      <FountainDecor
        src={W2_ASSETS.fountainRoses}
        alt=""
        aria-hidden
        decoding="async"
      />
    </InvitationSection>
  );
};
