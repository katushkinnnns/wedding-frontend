import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import {
  Section,
  SectionTitle,
} from '@/templates/wedding2/components/Wedding2Ui';
import { defaultMossWishesText } from '@/templates/wedding2/theme';

type Wedding2WishesSectionProps = {
  content: SiteContent;
};

const Quote = styled.p`
  margin: 0 auto;
  max-width: 26rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1.05rem, 3.8vw, 1.2rem);
  font-weight: 300;
  font-style: italic;
  line-height: 1.55;
  text-align: center;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Wedding2WishesSection = ({ content }: Wedding2WishesSectionProps) => {
  const title = content.wishes.title || content.classicLayout.wishesLabel || 'Пожелания';
  const text = content.wishes.text.trim() || defaultMossWishesText;

  return (
    <Section $tone="mist" aria-label="Пожелания">
      <SectionTitle>{title}</SectionTitle>
      <Quote>{text}</Quote>
    </Section>
  );
};
