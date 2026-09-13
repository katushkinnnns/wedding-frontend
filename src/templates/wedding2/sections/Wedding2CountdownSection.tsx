import { useEffect, useState } from 'react';
import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { Wedding2CoastalStrip } from '@/templates/wedding2/components/Wedding2CoastalStrip';

type Wedding2CountdownSectionProps = {
  content: SiteContent;
};

const pad = (value: number) => String(value).padStart(2, '0');

const CountdownTitle = styled.h2`
  margin: 0 0 1.75rem;
  padding: 0.2rem 0.35rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.85rem, 7vw, 2.55rem);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 0.02em;
  text-align: center;
  text-transform: none;
  color: ${({ theme }) => theme.colors.pearl};
  text-shadow:
    0 -1px 0 rgba(255, 255, 255, 0.4),
    0 1px 0 rgba(15, 40, 64, 0.22),
    0 2px 3px rgba(15, 40, 64, 0.22);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.65rem;
  max-width: 380px;
  margin: 0 auto;
`;

const Unit = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  padding: 1rem 0.35rem;
  border: 1px solid rgba(245, 248, 252, 0.28);
  background: rgba(15, 40, 64, 0.22);
  backdrop-filter: blur(4px);
`;

const Value = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.6rem, 6vw, 2.2rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.pearl};
  font-variant-numeric: tabular-nums;
`;

const Label = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(245, 248, 252, 0.72);
`;

export const Wedding2CountdownSection = ({ content }: Wedding2CountdownSectionProps) => {
  const target = new Date(content.weddingDate);
  const [now, setNow] = useState(() => new Date());
  const title = content.classicLayout.countdownTitle || 'До свадьбы осталось';

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const total = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const units = [
    { label: 'Дней', value: Math.floor(total / 86400) },
    { label: 'Часов', value: Math.floor((total % 86400) / 3600) },
    { label: 'Минут', value: Math.floor((total % 3600) / 60) },
    { label: 'Секунд', value: total % 60 },
  ];

  return (
    <Wedding2CoastalStrip variant="bottom">
      <section aria-label="Таймер">
        <CountdownTitle>{title}</CountdownTitle>
        <Grid>
          {units.map(({ label, value }) => (
            <Unit key={label}>
              <Value>{pad(value)}</Value>
              <Label>{label}</Label>
            </Unit>
          ))}
        </Grid>
      </section>
    </Wedding2CoastalStrip>
  );
};
