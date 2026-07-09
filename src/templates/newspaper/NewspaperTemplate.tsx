import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styled from 'styled-components';
import { MusicControlSection } from '@/sections/MusicControlSection';
import { TemplateBackground } from '@/components/TemplateBackground';
import { defaultRsvpQuestions } from '@/lib/siteContent';
import { normalizeSiteContent } from '@/lib/siteContent';
import { resolveMediaUrl } from '@/lib/api';
import { useRsvpSubmit } from '@/hooks/useApi';
import type { SiteContent, Site, RsvpQuestion } from '@/lib/schemas';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useForm } from 'react-hook-form';
import type { RsvpInput } from '@/lib/schemas';

type NewspaperVariant = 'A' | 'B' | 'C';

type NewspaperTemplateProps = {
  site: Site;
  isPlaying: boolean;
  isMuted: boolean;
  canPlayMusic: boolean;
  onToggleMusic: () => void;
  onMuteToggle: () => void;
};

const PAPER_BG = '#F6F2E8';
const INK = '#1B1B1B';
const INK_MUTED = '#6A6A6A';
const EMERGENCY_RED = '#B51E1E';

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' });
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const parseCoupleNames = (coupleNames: string): { a: string; b: string } => {
  const cleaned = coupleNames.trim();
  const splitters = [' и ', ' & ', '/', ' — ', '-', ','];
  for (const splitter of splitters) {
    if (cleaned.includes(splitter)) {
      const parts = cleaned.split(splitter).map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) return { a: parts[0], b: parts[1] };
    }
  }
  return { a: cleaned, b: '' };
};

const buildMapUrl = (venue: SiteContent['venue']) => {
  if (venue.mapUrl) return venue.mapUrl;
  return `https://yandex.ru/maps/?pt=${venue.lng},${venue.lat}&z=16&l=map`;
};

const getProgramByTitle = (program: SiteContent['program'], pattern: RegExp) => {
  return program.find((p) => pattern.test(p.title)) || null;
};

const getTimeLabel = (program: SiteContent['program']) => {
  const ceremony =
    getProgramByTitle(program, /церемония|загс|свадебная/i) ||
    program[0] || { time: '', title: '' };
  const banquet =
    getProgramByTitle(program, /банкет|ресторан|ужин/i) ||
    program.find((p) => /банк/i.test(p.title)) ||
    program[1] ||
    program[0] ||
    { time: '', title: '' };
  return { ceremonyTime: ceremony.time, banquetTime: banquet.time };
};

const getBannerPhotoSrc = (polaroidImageUrl?: string) => {
  if (!polaroidImageUrl) return '';
  return resolveMediaUrl(polaroidImageUrl);
};

const ensureVariant = (value: string | null): NewspaperVariant => {
  if (value === 'A' || value === 'B' || value === 'C') return value;
  return 'A';
};

const getVariantConfig = (variant: NewspaperVariant) => {
  if (variant === 'B') {
    return {
      headerFont: `'Libre Baskerville', serif`,
      headlineFont: `'Bodoni Moda', serif`,
      photoMode: 'halftone' as const,
      emergencyLayout: 'compact' as const,
      typewriterWeight: 600,
    };
  }
  if (variant === 'C') {
    return {
      headerFont: `'Playfair Display', serif`,
      headlineFont: `'Old Standard TT', serif`,
      photoMode: 'engrave' as const,
      emergencyLayout: 'sidebar' as const,
      typewriterWeight: 700,
    };
  }
  return {
    headerFont: `'Playfair Display', serif`,
    headlineFont: `'Old Standard TT', serif`,
    photoMode: 'grain' as const,
    emergencyLayout: 'full' as const,
    typewriterWeight: 700,
  };
};

const CoverEdge = styled.div`
  position: relative;
  border-radius: 12px;
  background: ${PAPER_BG};
  overflow: hidden;
  color: ${INK};
  box-shadow:
    0 18px 50px rgba(0, 0, 0, 0.08),
    0 2px 0 rgba(0, 0, 0, 0.04);

  &::before {
    content: '';
    position: absolute;
    inset: -40px;
    background:
      radial-gradient(circle at 10% 10%, rgba(0, 0, 0, 0.05), transparent 55%),
      radial-gradient(circle at 80% 30%, rgba(0, 0, 0, 0.045), transparent 55%),
      radial-gradient(circle at 30% 80%, rgba(0, 0, 0, 0.035), transparent 55%),
      repeating-linear-gradient(
        115deg,
        rgba(0, 0, 0, 0.03) 0px,
        rgba(0, 0, 0, 0.03) 1px,
        transparent 3px,
        transparent 6px
      );
    opacity: 0.22;
    filter: contrast(120%);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.04) 100%);
    pointer-events: none;
  }

  border: 1px solid rgba(0, 0, 0, 0.06);
`;

const VariantPicker = styled.div`
  position: absolute;
  top: 14px;
  right: 14px;
  display: flex;
  gap: 6px;
  padding: 6px;
  background: rgba(245, 240, 235, 0.72);
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 999px;
  backdrop-filter: blur(8px);
  z-index: 5;
`;

const VariantButton = styled.button<{ active: boolean }>`
  width: 34px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: ${({ active }) => (active ? 'rgba(0,0,0,0.08)' : 'transparent')};
  color: ${INK};
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease, box-shadow 140ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  }

  &:disabled {
    cursor: default;
    opacity: 0.6;
    transform: none;
    box-shadow: none;
  }
`;

const CoverInner = styled.div`
  position: relative;
  padding: 20px 18px 16px;
  min-height: 680px;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 12px;
`;

const NewspaperTop = styled.header`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: start;
`;

const EditionTitle = styled.div<{ fontFamily: string }>`
  font-family: ${({ fontFamily }) => fontFamily};
  letter-spacing: 0.06em;
  font-weight: 700;
  font-size: 22px;
  text-transform: uppercase;
`;

const FoundedLine = styled.div`
  margin-top: 6px;
  font-family: 'Libre Baskerville', serif;
  color: ${INK_MUTED};
  font-size: 12px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
`;

const ExtraKickerPrimary = styled.div`
  margin-top: 10px;
  font-family: 'Bodoni Moda', serif;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 13px;
`;

const ExtraKickerSecondary = styled.div`
  margin-top: 4px;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: ${INK_MUTED};
  text-transform: uppercase;
  font-size: 12px;
`;

const IssueDate = styled.div`
  justify-self: end;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  color: ${INK_MUTED};
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding-top: 2px;
`;

const MainHeadline = styled.div<{ fontFamily: string }>`
  margin-top: 6px;
  font-family: ${({ fontFamily }) => fontFamily};
  font-size: clamp(34px, 5.5vw, 56px);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  position: relative;

  /* "Потертость" как типографский эффект */
  &::after {
    content: '';
    position: absolute;
    left: -6px;
    right: -6px;
    top: 12%;
    bottom: -8%;
    background:
      repeating-linear-gradient(
        90deg,
        rgba(0, 0, 0, 0.12) 0px,
        rgba(0, 0, 0, 0.12) 1px,
        transparent 3px
      );
    opacity: 0.12;
    mix-blend-mode: multiply;
    pointer-events: none;
    transform: rotate(-0.8deg);
  }
`;

const CoupleAnnouncement = styled.div`
  margin-top: 8px;
  font-family: 'Crimson Text', serif;
  color: ${INK};
  font-size: 18px;
  font-weight: 600;
`;

const SubHeadline = styled.div`
  margin-top: 6px;
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
  font-size: 15px;
  line-height: 1.35;
`;

const PhotoBlock = styled.div<{ photoMode: 'grain' | 'halftone' | 'engrave' }>`
  margin-top: 8px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.35);
  overflow: hidden;
  position: relative;

  & img {
    transition: transform 260ms ease, filter 260ms ease;
    transform: scale(1.02);
    will-change: transform;
  }

  &:hover img {
    transform: scale(1.08);
    filter: grayscale(1) contrast(1.12);
  }
`;

const PhotoImg = styled.img`
  width: 100%;
  height: auto;
  display: block;
  filter: grayscale(1) contrast(1.08);
  transform: scale(1.02);
`;

const PhotoGrainOverlay = styled.div<{ photoMode: string }>`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.45;
  mix-blend-mode: multiply;

  ${({ photoMode }) =>
    photoMode === 'halftone'
      ? `
    background-image:
      radial-gradient(circle, rgba(0,0,0,0.25) 1px, transparent 1px);
    background-size: 4px 4px;
    background-position: 0 0;
  `
      : photoMode === 'engrave'
        ? `
    background:
      repeating-linear-gradient(90deg, rgba(0,0,0,0.22), transparent 2px, transparent 5px),
      repeating-linear-gradient(0deg, rgba(0,0,0,0.14), transparent 2px, transparent 6px);
    opacity: 0.22;
  `
        : `
    background:
      radial-gradient(circle at 20% 30%, rgba(0,0,0,0.16), transparent 45%),
      radial-gradient(circle at 70% 60%, rgba(0,0,0,0.14), transparent 52%),
      repeating-linear-gradient(115deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 2px, transparent 6px);
    opacity: 0.32;
  `}
`;

const EmergencyRow = styled.div<{ layout: 'full' | 'compact' | 'sidebar' }>`
  margin-top: 12px;
  display: grid;
  grid-template-columns: ${({ layout }) => (layout === 'full' ? 'auto 1fr' : layout === 'sidebar' ? '180px 1fr' : '1fr')};
  gap: 12px;
  align-items: stretch;

  ${({ layout }) =>
    layout === 'compact'
      ? `
    grid-template-columns: 1fr;
    `
      : ''}
`;

const EmergencyBadge = styled.div<{ layout: 'full' | 'compact' | 'sidebar' }>`
  background: ${EMERGENCY_RED};
  color: #fff;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: ${({ layout }) => (layout === 'sidebar' ? '14px 14px' : '10px 12px')};
  font-size: ${({ layout }) => (layout === 'full' ? '15px' : '14px')};
  border-radius: 6px;
  align-self: ${({ layout }) => (layout === 'compact' ? 'start' : 'stretch')};
  position: relative;
`;

const EmergencyCorner = styled.div`
  position: absolute;
  top: 78px;
  right: 18px;
  z-index: 6;
`;

const EmergencyText = styled.div`
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
  font-size: 14px;
  line-height: 1.35;
  padding-top: 2px;
`;

const CoverBottomRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
`;

const CoverButton = styled.button`
  width: 100%;
  border: 1px solid rgba(0, 0, 0, 0.14);
  background: rgba(0, 0, 0, 0.04);
  color: ${INK};
  border-radius: 10px;
  padding: 14px 14px;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  cursor: pointer;
  transition: transform 160ms ease, background 160ms ease, box-shadow 160ms ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(0, 0, 0, 0.06);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.09);
  }

  &:disabled {
    cursor: default;
    opacity: 0.65;
    transform: none;
    box-shadow: none;
  }
`;

const IssueWrap = styled.div`
  position: relative;
  margin-top: 18px;
  padding: 18px 18px 24px;
  max-width: 980px;
  margin-left: auto;
  margin-right: auto;
`;

const IssuePaper = styled.div`
  background: ${PAPER_BG};
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 14px;
  overflow: hidden;
  box-shadow:
    0 20px 70px rgba(0, 0, 0, 0.1),
    0 2px 0 rgba(0, 0, 0, 0.04);

  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      repeating-linear-gradient(
        110deg,
        rgba(0, 0, 0, 0.04) 0px,
        rgba(0, 0, 0, 0.04) 1px,
        transparent 4px,
        transparent 9px
      );
    opacity: 0.15;
    pointer-events: none;
    mix-blend-mode: multiply;
  }
`;

const IssueGrid = styled.div`
  position: relative;
  z-index: 1;
  padding: 18px;
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: 16px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const NewspaperHeading = styled.h2<{ fontFamily: string; weight: number }>`
  margin: 0;
  font-family: ${({ fontFamily }) => fontFamily};
  font-weight: ${({ weight }) => weight};
  letter-spacing: -0.01em;
  color: ${INK};
  text-transform: uppercase;
  line-height: 1.05;
  font-size: 34px;
`;

const SectionCard = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.07);
  background: rgba(255, 255, 255, 0.28);
  border-radius: 12px;
  padding: 14px;
  transition: transform 170ms ease, box-shadow 170ms ease, background 170ms ease;

  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.34);
    box-shadow: 0 22px 55px rgba(0, 0, 0, 0.12);
  }
`;

const SidebarStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const DropcapText = styled.div`
  column-count: 3;
  column-gap: 24px;
  & p {
    break-inside: avoid;
    margin: 0 0 12px;
  }

  & .dropcap {
    float: left;
    font-family: 'Old Standard TT', serif;
    font-weight: 700;
    font-size: 54px;
    line-height: 0.92;
    color: ${INK};
    padding-right: 10px;
    margin-top: 7px;
  }

  @media (max-width: 860px) {
    column-count: 1;
  }
`;

const MiniPhotoGrid = styled.div`
  margin-top: 14px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

const MiniPhoto = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.07);
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;
  border-radius: 10px;
  position: relative;
  min-height: 110px;

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    filter: grayscale(1) contrast(1.1);
    transform: scale(1.05);
    transition: transform 220ms ease, filter 220ms ease;
  }

  &:hover img {
    transform: scale(1.12);
    filter: grayscale(1) contrast(1.15);
  }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.25;
    mix-blend-mode: multiply;
    background:
      radial-gradient(circle at 20% 10%, rgba(0,0,0,0.2), transparent 55%),
      repeating-linear-gradient(125deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 2px, transparent 7px);
    pointer-events: none;
  }
`;

const HotFactsList = styled.ul`
  list-style: disc;
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const HotFactItem = styled.li`
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
  line-height: 1.45;
  font-size: 14.5px;
`;

const TechList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const TechItem = styled.li`
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
  line-height: 1.5;
  font-size: 14.5px;
  padding-left: 16px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.65em;
    width: 8px;
    height: 1px;
    background: rgba(0, 0, 0, 0.25);
  }
`;

const EmergencyBox = styled.div`
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  overflow: hidden;
  background: rgba(181, 30, 30, 0.06);
`;

const EmergencyHeader = styled.div`
  background: ${EMERGENCY_RED};
  color: #fff;
  padding: 12px 14px;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const EmergencyBody = styled.div`
  padding: 12px 14px;
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
  line-height: 1.6;
  font-size: 14.5px;
`;

const ProgramTable = styled.div`
  display: grid;
  gap: 10px;
`;

const ProgramRow = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.25);
`;

const ProgramTime = styled.div`
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  color: ${INK};
  letter-spacing: 0.04em;
`;

const ProgramTitle = styled.div`
  font-family: 'EB Garamond', serif;
  color: ${INK_MUTED};
`;

const DressCodeWrap = styled.div`
  display: grid;
  gap: 12px;
`;

const SwatchRow = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
`;

const Swatch = styled.div<{ color: string }>`
  height: 34px;
  background: ${({ color }) => color};
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
`;

const MapLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.04);
  padding: 12px 14px;
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${INK};
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.09);
  }
`;

const CountdownGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CountdownUnit = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.07);
  background: rgba(255, 255, 255, 0.22);
  border-radius: 12px;
  padding: 12px 10px;
  text-align: center;
`;

const CountdownValue = styled.div`
  font-family: 'Old Standard TT', serif;
  font-weight: 700;
  font-size: 44px;
  letter-spacing: 0.02em;
`;

const CountdownLabel = styled.div`
  margin-top: 6px;
  font-family: 'Libre Baskerville', serif;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: ${INK_MUTED};
  font-size: 12px;
`;

const Typewriter = ({
  text,
  fontFamily,
  weight,
}: {
  text: string;
  fontFamily: string;
  weight: number;
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
    rootMargin: '0px 0px -10% 0px',
  });

  if (prefersReducedMotion) {
    return (
      <span
        ref={ref}
        style={{ fontFamily, fontWeight: weight, display: 'inline-block' }}
      >
        {text}
      </span>
    );
  }

  const chars = Array.from(text);

  return (
    <span
      ref={ref}
      style={{ fontFamily, fontWeight: weight, display: 'inline-block', whiteSpace: 'pre-wrap' }}
      aria-label={text}
    >
      {chars.map((ch, idx) => {
        const isSpace = ch === ' ';
        return (
          <motion.span
            key={`${ch}-${idx}`}
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.32, delay: inView ? idx * 0.015 : 0 }}
            style={{ display: isSpace ? 'inline-block' : 'inline-block' }}
          >
            {ch}
          </motion.span>
        );
      })}
    </span>
  );
};

const PrintedImage = ({ src, alt }: { src: string; alt: string }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
    rootMargin: '0px 0px -12% 0px',
  });

  if (prefersReducedMotion) {
    return <img src={src} alt={alt} loading="lazy" />;
  }

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      initial={{ opacity: 0, filter: 'blur(14px) grayscale(1) contrast(1.1)' }}
      animate={
        inView
          ? { opacity: 1, filter: 'blur(0px) grayscale(1) contrast(1.1)' }
          : { opacity: 0, filter: 'blur(14px) grayscale(1) contrast(1.1)' }
      }
      transition={{ duration: 0.75, ease: [0.22, 0.61, 0.36, 1] as const }}
    />
  );
};

const NewspaperRsvpForm = ({ slug, content }: { slug: string; content: SiteContent }) => {
  const questions = content.rsvpQuestions?.length ? content.rsvpQuestions : defaultRsvpQuestions();
  const RSVP_KEY = `curwedding_newspaper_rsvp_sent_${slug}`;
  const [sent, setSent] = useState(() => localStorage.getItem(RSVP_KEY) === 'true');
  const mutation = useRsvpSubmit(slug);

  const buildDefaultValues = (q: RsvpQuestion[]) => {
    const values: Record<string, string> = {};
    q.forEach((item) => {
      if ((item.type === 'radio' || item.type === 'select') && item.options?.length) {
        values[item.id] = item.options[0];
      } else {
        values[item.id] = '';
      }
    });
    return values;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>({
    defaultValues: buildDefaultValues(questions),
  });

  const onSubmit = async (data: Record<string, string>) => {
    const payload: RsvpInput = { answers: data };
    await mutation.mutateAsync(payload);
    localStorage.setItem(RSVP_KEY, 'true');
    setSent(true);
  };

  if (sent) {
    const { a, b } = parseCoupleNames(content.coupleNames);
    return (
      <SectionCard style={{ background: 'rgba(255,255,255,0.24)' }}>
        <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700} style={{ fontSize: 28 }}>
          Спасибо, что становитесь частью истории
        </NewspaperHeading>
        <p style={{ marginTop: 10, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.7 }}>
          С любовью {a || 'Александр'} {b ? `♡ ${b}` : ''}
        </p>
      </SectionCard>
    );
  }

  const Field = styled.div``;

  const Input = styled.input`
    width: 100%;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.6);
    padding: 11px 12px;
    font-family: 'EB Garamond', serif;
    font-size: 15px;
    color: ${INK};

    &:focus {
      outline: none;
      border-color: rgba(0, 0, 0, 0.28);
      box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
    }
  `;

  const Textarea = styled.textarea`
    width: 100%;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.6);
    padding: 11px 12px;
    font-family: 'EB Garamond', serif;
    font-size: 15px;
    color: ${INK};

    &:focus {
      outline: none;
      border-color: rgba(0, 0, 0, 0.28);
      box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
    }
  `;

  const Select = styled.select`
    width: 100%;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.6);
    padding: 11px 12px;
    font-family: 'EB Garamond', serif;
    font-size: 15px;
    color: ${INK};
  `;

  const RadioGroup = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 8px;
  `;

  const RadioLabel = styled.label`
    display: inline-flex;
    gap: 10px;
    align-items: center;
    cursor: pointer;
    user-select: none;
    font-family: 'EB Garamond', serif;
    color: ${INK_MUTED};
  `;

  const SubmitButton = styled.button`
    width: 100%;
    margin-top: 12px;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 12px;
    background: ${INK};
    color: #fff;
    padding: 14px 14px;
    font-family: 'Old Standard TT', serif;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: transform 160ms ease, box-shadow 160ms ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.18);
    }

    &:disabled {
      cursor: default;
      opacity: 0.7;
      transform: none;
      box-shadow: none;
    }
  `;

  const FormLabel = styled.label`
    font-family: 'Libre Baskerville', serif;
    color: ${INK};
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  `;

  return (
    <SectionCard>
      <Typewriter text="RSVP" fontFamily={`'Old Standard TT', serif`} weight={700} />
      <p style={{ marginTop: 8, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.6 }}>
        Подтвердите участие. Имя, фамилия и короткий ответ для редакции.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: 14 }}>
        <div style={{ display: 'grid', gap: 12 }}>
          {questions.map((q) => {
            const errorText = errors[q.id]?.message as string | undefined;

            if (q.type === 'radio') {
              const options = q.options || [];
              return (
                <Field key={q.id}>
                  <FormLabel htmlFor={q.id}>{q.label}</FormLabel>
                  <RadioGroup role="radiogroup" aria-label={q.label}>
                    {options.map((opt) => {
                      const label =
                        q.id === 'attendance'
                          ? opt === 'Приду'
                            ? 'С удовольствием!'
                            : 'К сожалению, не получится'
                          : opt;

                      return (
                        <RadioLabel key={opt}>
                          <input
                            type="radio"
                            value={opt}
                            {...register(q.id, { required: q.required ? 'Обязательное поле' : false })}
                            aria-invalid={!!errorText}
                          />
                          {label}
                        </RadioLabel>
                      );
                    })}
                  </RadioGroup>
                  {errorText && (
                    <div style={{ marginTop: 8, color: 'rgb(181, 30, 30)', fontFamily: `'EB Garamond', serif` }}>
                      {errorText}
                    </div>
                  )}
                </Field>
              );
            }

            if (q.type === 'textarea') {
              return (
                <Field key={q.id}>
                  <FormLabel htmlFor={q.id}>{q.label}</FormLabel>
                  <Textarea
                    id={q.id}
                    rows={3}
                    {...register(q.id, { required: q.required ? 'Обязательное поле' : false })}
                    aria-invalid={!!errorText}
                  />
                  {errorText && (
                    <div style={{ marginTop: 8, color: 'rgb(181, 30, 30)', fontFamily: `'EB Garamond', serif` }}>
                      {errorText}
                    </div>
                  )}
                </Field>
              );
            }

            if (q.type === 'select') {
              const options = q.options || [];
              return (
                <Field key={q.id}>
                  <FormLabel htmlFor={q.id}>{q.label}</FormLabel>
                  <Select
                    id={q.id}
                    {...register(q.id, { required: q.required ? 'Обязательное поле' : false })}
                    aria-invalid={!!errorText}
                  >
                    {options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                  {errorText && (
                    <div style={{ marginTop: 8, color: 'rgb(181, 30, 30)', fontFamily: `'EB Garamond', serif` }}>
                      {errorText}
                    </div>
                  )}
                </Field>
              );
            }

            return (
              <Field key={q.id}>
                <FormLabel htmlFor={q.id}>{q.label}</FormLabel>
                <Input
                  id={q.id}
                  {...register(q.id, { required: q.required ? 'Обязательное поле' : false })}
                  aria-invalid={!!errorText}
                />
                {errorText && (
                  <div style={{ marginTop: 8, color: 'rgb(181, 30, 30)', fontFamily: `'EB Garamond', serif` }}>
                    {errorText}
                  </div>
                )}
              </Field>
            );
          })}

          {mutation.isError && (
            <div style={{ color: 'rgb(181, 30, 30)', fontFamily: `'EB Garamond', serif`, marginTop: 8 }}>
              {(mutation.error as Error)?.message || 'Ошибка отправки'}
            </div>
          )}

          <SubmitButton type="submit" disabled={mutation.isPending}>
            ОТПРАВИТЬ В РЕДАКЦИЮ
          </SubmitButton>
        </div>
      </form>
    </SectionCard>
  );
};

const NewspaperIssue = ({
  content,
  variant,
  slug,
}: {
  content: SiteContent;
  variant: NewspaperVariant;
  slug: string;
}) => {
  const config = getVariantConfig(variant);
  const { a, b } = parseCoupleNames(content.coupleNames);
  const bannerSrc = getBannerPhotoSrc(content.polaroid.imageUrl);
  const { ceremonyTime, banquetTime } = getTimeLabel(content.program);
  const mapUrl = buildMapUrl(content.venue);

  const targetDate = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((targetDate.getTime() - now.getTime()) / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const articleText = useMemo(() => {
    const paragraphs = content.invitationText?.length ? content.invitationText : [''];
    return paragraphs.join('\n\n');
  }, [content.invitationText]);

  const articleParagraphs = useMemo(() => {
    return articleText
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean)
      .slice(0, 4);
  }, [articleText]);

  const emergencyText =
    'Редакция сообщает, что гости приглашены разделить этот счастливый день вместе с молодожёнами.';

  return (
    <IssueWrap>
      <IssuePaper>
        <IssueGrid>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionCard>
              <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700}>
                <Typewriter text="История, которую ждали все..." fontFamily={`'Old Standard TT', serif`} weight={700} />
              </NewspaperHeading>

              <div style={{ marginTop: 12 }}>
                <DropcapText>
                  {articleParagraphs.map((p, idx) => {
                    if (!p) return null;
                    const trimmed = p.trim();
                    const first = trimmed.slice(0, 1);
                    const rest = trimmed.slice(1);
                    if (idx === 0) {
                      return (
                        <p key={idx}>
                          <span className="dropcap">{first}</span>
                          {rest}
                        </p>
                      );
                    }
                    return <p key={idx}>{trimmed}</p>;
                  })}
                </DropcapText>
              </div>

              <MiniPhotoGrid aria-label="Винтажные фотографии">
                {bannerSrc ? (
                  <>
                    <MiniPhoto>
                      <PrintedImage src={bannerSrc} alt="Пара (винтажная вырезка)" />
                    </MiniPhoto>
                    <MiniPhoto>
                      <PrintedImage src={bannerSrc} alt="Пара (винтажная вырезка)" />
                    </MiniPhoto>
                  </>
                ) : (
                  <>
                    <MiniPhoto>
                      <div />
                    </MiniPhoto>
                    <MiniPhoto>
                      <div />
                    </MiniPhoto>
                  </>
                )}
              </MiniPhotoGrid>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={config.headerFont} weight={config.typewriterWeight} style={{ fontSize: 26 }}>
                <Typewriter text="Срочная новость" fontFamily={config.headerFont} weight={config.typewriterWeight} />
              </NewspaperHeading>
              <EmergencyBox style={{ marginTop: 12 }}>
                <EmergencyHeader>ЭКСТРЕННО</EmergencyHeader>
                <EmergencyBody>{emergencyText}</EmergencyBody>
              </EmergencyBox>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={`'Libre Baskerville', serif`} weight={700} style={{ fontSize: 26 }}>
                <Typewriter text="Интервью" fontFamily={`'Libre Baskerville', serif`} weight={700} />
              </NewspaperHeading>
              <p style={{ marginTop: 10, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.7 }}>
                Редакция поинтересовалась у {a || 'молодожёнов'}: как звучит главный смысл этого дня?
              </p>
              <p style={{ marginTop: 10, fontFamily: `'Crimson Text', serif`, color: INK, lineHeight: 1.7 }}>
                {articleParagraphs[0] || 'Мы ждали этот момент всю жизнь и теперь хотим разделить его с вами.'}
              </p>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700} style={{ fontSize: 26 }}>
                <Typewriter text="Программа дня" fontFamily={`'Old Standard TT', serif`} weight={700} />
              </NewspaperHeading>
              <ProgramTable style={{ marginTop: 12 }}>
                {content.program.map((item, idx) => (
                  <ProgramRow key={`${item.time}-${idx}`}>
                    <ProgramTime>{item.time}</ProgramTime>
                    <ProgramTitle>{item.title}</ProgramTitle>
                  </ProgramRow>
                ))}
              </ProgramTable>
            </SectionCard>
          </div>

          <SidebarStack>
            <SectionCard>
              <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700} style={{ fontSize: 22 }}>
                <Typewriter text="Горячие факты" fontFamily={`'Old Standard TT', serif`} weight={700} />
              </NewspaperHeading>

              <HotFactsList style={{ marginTop: 12 }}>
                <HotFactItem>
                  Дата свадьбы: <b style={{ color: INK }}>{formatDate(content.weddingDate)}</b>
                </HotFactItem>
                <HotFactItem>
                  Время церемонии: <b style={{ color: INK }}>{ceremonyTime || '—'}</b>
                </HotFactItem>
                <HotFactItem>
                  Адрес: <b style={{ color: INK }}>{content.venue.address || '—'}</b>
                </HotFactItem>
                <HotFactItem>
                  Начало банкета: <b style={{ color: INK }}>{banquetTime || '—'}</b>
                </HotFactItem>
              </HotFactsList>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={config.headerFont} weight={config.typewriterWeight} style={{ fontSize: 22 }}>
                <Typewriter text="РЕКОМЕНДУЕМ К ПРОЧТЕНИЮ" fontFamily={config.headerFont} weight={config.typewriterWeight} />
              </NewspaperHeading>
              <DressCodeWrap style={{ marginTop: 10 }}>
                <p style={{ margin: 0, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.6 }}>
                  Дресс-код мероприятия: элегантная классика.
                </p>
                <p style={{ margin: 0, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.6 }}>
                  Бежевые оттенки · Черный · Белый · Шампань
                </p>
                <SwatchRow aria-label="Палитра дресс-кода">
                  {content.dressCode.colors.slice(0, 6).map((color, idx) => (
                    <Swatch key={`${color}-${idx}`} color={color} />
                  ))}
                </SwatchRow>
              </DressCodeWrap>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={`'Libre Baskerville', serif`} weight={700} style={{ fontSize: 22 }}>
                <Typewriter text="КАК НАС НАЙТИ" fontFamily={`'Libre Baskerville', serif`} weight={700} />
              </NewspaperHeading>
              <p style={{ marginTop: 10, fontFamily: `'EB Garamond', serif`, color: INK_MUTED, lineHeight: 1.6 }}>
                {content.venue.name ? `Локация: ${content.venue.name}` : 'Локация'}
              </p>
              <div style={{ marginTop: 10 }}>
                <MapLink href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label="Открыть карту на Яндексе">
                  Открыть Яндекс.Карту
                </MapLink>
              </div>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700} style={{ fontSize: 22 }}>
                <Typewriter
                  text="До выхода главной новости осталось"
                  fontFamily={`'Old Standard TT', serif`}
                  weight={700}
                />
              </NewspaperHeading>

              <CountdownGrid style={{ marginTop: 12 }}>
                <CountdownUnit>
                  <CountdownValue>{pad2(days)}</CountdownValue>
                  <CountdownLabel>Дни</CountdownLabel>
                </CountdownUnit>
                <CountdownUnit>
                  <CountdownValue>{pad2(hours)}</CountdownValue>
                  <CountdownLabel>Часы</CountdownLabel>
                </CountdownUnit>
                <CountdownUnit>
                  <CountdownValue>{pad2(minutes)}</CountdownValue>
                  <CountdownLabel>Минуты</CountdownLabel>
                </CountdownUnit>
                <CountdownUnit>
                  <CountdownValue>{pad2(seconds)}</CountdownValue>
                  <CountdownLabel>Секунды</CountdownLabel>
                </CountdownUnit>
              </CountdownGrid>
            </SectionCard>

            <SectionCard>
              <NewspaperHeading fontFamily={`'Libre Baskerville', serif`} weight={700} style={{ fontSize: 22 }}>
                <Typewriter text="Технологии" fontFamily={`'Libre Baskerville', serif`} weight={700} />
              </NewspaperHeading>
              <TechList style={{ marginTop: 12 }}>
                <TechItem>Next.js</TechItem>
                <TechItem>React</TechItem>
                <TechItem>Tailwind CSS</TechItem>
                <TechItem>Framer Motion</TechItem>
                <TechItem>GSAP</TechItem>
                <TechItem>Page Flip Animation</TechItem>
                <TechItem>Lenis Smooth Scroll</TechItem>
                <TechItem>Полностью адаптивный дизайн</TechItem>
                <TechItem>SEO-оптимизация</TechItem>
                <TechItem>Быстрая загрузка</TechItem>
              </TechList>
            </SectionCard>

            <NewspaperRsvpForm slug={slug} content={content} />
          </SidebarStack>
        </IssueGrid>

        <div style={{ position: 'relative', zIndex: 1, padding: '0 18px 24px' }}>
          <SectionCard style={{ marginTop: 16, padding: 18 }}>
            <NewspaperHeading fontFamily={`'Old Standard TT', serif`} weight={700} style={{ fontSize: 30, textAlign: 'center' }}>
              СПАСИБО,
              <br />
              ЧТО СТАНЕТЕ ЧАСТЬЮ НАШЕЙ ИСТОРИИ
            </NewspaperHeading>
            <p style={{ marginTop: 12, fontFamily: `'Great Vibes', cursive`, color: INK_MUTED, fontSize: 30, textAlign: 'center' }}>
              С любовью
            </p>
            <div style={{ marginTop: 6, fontFamily: `'Cormorant Garamond', serif`, fontSize: 22, color: INK, textAlign: 'center' }}>
              {a || 'Александр'} {b ? `♡ ${b}` : ''}
            </div>
          </SectionCard>
        </div>
      </IssuePaper>
    </IssueWrap>
  );
};

const OpeningFlipOverlay = ({
  onDone,
}: {
  onDone: () => void;
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      onDone();
      return;
    }
    const id = window.setTimeout(() => onDone(), 1850);
    return () => window.clearTimeout(id);
  }, [onDone, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const pageVariants = {
    closed: { opacity: 0, rotateX: -24, scaleY: 0.92, transformOrigin: 'top center' },
    open: {
      opacity: 1,
      rotateX: 0,
      scaleY: 1,
      transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] as const },
    },
  };

  return (
    <div
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(246, 242, 232, 0.65)',
        backdropFilter: 'blur(3px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 24,
        pointerEvents: 'none',
      }}
    >
      <div style={{ width: 'min(980px, 92vw)', height: 520, position: 'relative' }}>
        <motion.div
          variants={pageVariants}
          initial="closed"
          animate="open"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 14,
            background: PAPER_BG,
            border: '1px solid rgba(0,0,0,0.06)',
          }}
          transition={{ delay: 0.02 }}
        />
        <motion.div
          variants={pageVariants}
          initial="closed"
          animate="open"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 14,
            background: '#F3ECCE',
            border: '1px solid rgba(0,0,0,0.06)',
            transform: 'translateY(10px)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.08)',
          }}
          transition={{ delay: 0.14 }}
        />
        <motion.div
          variants={pageVariants}
          initial="closed"
          animate="open"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 14,
            background: '#EFE0C9',
            border: '1px solid rgba(0,0,0,0.06)',
            transform: 'translateY(20px)',
            boxShadow: '0 60px 110px rgba(0,0,0,0.08)',
          }}
          transition={{ delay: 0.26 }}
        />
      </div>
    </div>
  );
};

export const NewspaperTemplate = (props: NewspaperTemplateProps) => {
  const content = normalizeSiteContent(props.site.content);
  const { a, b } = parseCoupleNames(content.coupleNames);

  const prefersReducedMotion = usePrefersReducedMotion();
  const issueTopRef = useRef<HTMLDivElement | null>(null);

  const storageKey = `curwedding_newspaper_variant_${props.site.slug}`;
  const [variant, setVariant] = useState<NewspaperVariant>(() => ensureVariant(localStorage.getItem(storageKey)));

  useEffect(() => {
    localStorage.setItem(storageKey, variant);
  }, [storageKey, variant]);

  const [isOpened, setIsOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const config = getVariantConfig(variant);
  const bannerSrc = getBannerPhotoSrc(content.polaroid.imageUrl);
  const issueDateText = useMemo(() => formatDate(content.weddingDate), [content.weddingDate]);

  const handleSelectVariant = (next: NewspaperVariant) => {
    setVariant(next);
  };

  const handleReadIssue = () => {
    if (isOpened || isOpening) return;
    setIsOpening(true);
  };

  const handleFlipDone = () => {
    setIsOpening(false);
    setIsOpened(true);
    window.setTimeout(() => {
      if (issueTopRef.current) {
        issueTopRef.current.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }, 50);
  };

  return (
    <TemplateBackground backgroundImageUrl={content.backgroundImageUrl} className="newspaper-theme">
      <div style={{ minHeight: '100vh', padding: '18px 12px' }}>
        {!isOpened && (
          <CoverEdge style={{ maxWidth: 980, margin: '0 auto' }}>
            <CoverInner>
              <VariantPicker aria-label="Выбор оформления газеты">
                {(['A', 'B', 'C'] as NewspaperVariant[]).map((v) => (
                  <VariantButton
                    key={v}
                    type="button"
                    active={variant === v}
                    aria-label={`Выбрать вариант ${v}`}
                    onClick={() => handleSelectVariant(v)}
                    disabled={isOpening}
                  >
                    {v}
                  </VariantButton>
                ))}
              </VariantPicker>

              <NewspaperTop>
                <div>
                  <EditionTitle fontFamily={config.headerFont}>THE HAPPY NEWS</EditionTitle>
                  <FoundedLine>Основано в день нашей любви</FoundedLine>
                  <ExtraKickerPrimary>Extra! Extra!</ExtraKickerPrimary>
                  <ExtraKickerSecondary>Самая романтичная новость года!</ExtraKickerSecondary>
                </div>
                <IssueDate>{issueDateText}</IssueDate>
              </NewspaperTop>

              <div>
                <MainHeadline fontFamily={config.headlineFont}>ЭКСТРЕННАЯ НОВОСТЬ!</MainHeadline>
                <CoupleAnnouncement>
                  {a && b ? `${a} и ${b} объявляют о своей свадьбе!` : `${content.coupleNames} объявляют о своей свадьбе!`}
                </CoupleAnnouncement>
                <PhotoBlock photoMode={config.photoMode}>
                  {bannerSrc ? <PhotoImg src={bannerSrc} alt="Пара в стиле старой газеты" loading="lazy" /> : null}
                  <PhotoGrainOverlay photoMode={config.photoMode} />
                </PhotoBlock>
                <SubHeadline>
                  После нескольких лет счастливой истории любви редакция официально подтверждает — свадьбе быть!
                </SubHeadline>
                {config.emergencyLayout === 'compact' ? (
                  <>
                    <EmergencyCorner>
                      <EmergencyBadge layout="compact">ЭКСТРЕННО</EmergencyBadge>
                    </EmergencyCorner>
                    <div style={{ marginTop: 10, paddingRight: 120 }}>
                      <EmergencyText>
                        Редакция сообщает, что гости приглашены разделить этот счастливый день вместе с молодожёнами.
                      </EmergencyText>
                    </div>
                  </>
                ) : (
                  <EmergencyRow layout={config.emergencyLayout}>
                    <EmergencyBadge layout={config.emergencyLayout}>ЭКСТРЕННО</EmergencyBadge>
                    <EmergencyText>
                      Редакция сообщает, что гости приглашены разделить этот счастливый день вместе с молодожёнами.
                    </EmergencyText>
                  </EmergencyRow>
                )}
              </div>

              <CoverBottomRow>
                <CoverButton type="button" onClick={handleReadIssue} disabled={isOpening || isOpened} aria-label="Читать выпуск">
                  Читать выпуск
                </CoverButton>

                <p style={{ margin: 0, textAlign: 'center', fontFamily: `'Libre Baskerville', serif`, color: INK_MUTED, lineHeight: 1.55, fontSize: 13 }}>
                  Программа: {content.program[0]?.time || '—'} · Церемония · {content.program[1]?.time || '—'} · Банкет.
                </p>
              </CoverBottomRow>
            </CoverInner>
          </CoverEdge>
        )}

        <AnimatePresence>
          {isOpened && (
            <motion.div
              key="newspaper-issue"
              ref={issueTopRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <NewspaperIssue content={content} variant={variant} slug={props.site.slug} />
              {content.audio.showControl ? (
                <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
                  <MusicControlSection
                    content={content}
                    isPlaying={props.isPlaying}
                    canPlay={props.canPlayMusic}
                    onToggleMusic={props.onToggleMusic}
                  />
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>{isOpening && <OpeningFlipOverlay onDone={handleFlipDone} />}</AnimatePresence>
      </div>
    </TemplateBackground>
  );
};

