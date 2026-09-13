import { addDays, format } from 'date-fns';
import { ru } from 'date-fns/locale';
import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { Section, SectionTitle } from '@/templates/wedding2/components/Wedding2Ui';

type Wedding2DateSectionProps = {
  content: SiteContent;
};

const DEFAULT_WAITING = 'Мы ждем Вас';
const HEART = '#d32f2f';

const LEGACY_WAITING_LABELS = new Set([
  'Мы ждём вас',
  'Мы ждем вас',
  'Мы ждём Вас',
  'Мы ждем Вас',
  'Мы ждём вас!',
  'Мы ждем вас!',
]);

const resolveWaitingLabel = (label: string | undefined) => {
  const trimmed = label?.trim() || '';
  if (!trimmed || LEGACY_WAITING_LABELS.has(trimmed)) {
    return DEFAULT_WAITING;
  }

  return trimmed;
};

const DateSection = styled(Section)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 2rem;
  padding-bottom: 2.5rem;
`;

const NotePaper = styled.article`
  position: relative;
  width: min(100%, 320px);
  padding: 1.55rem 1.35rem 1.7rem;
  background: #eaf4f8;
  color: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 6px 18px rgba(90, 130, 155, 0.1);
  clip-path: polygon(
    0% 0%,
    100% 0%,
    100% 92%,
    97% 94%,
    94% 91%,
    90% 95%,
    86% 92%,
    82% 96%,
    78% 91%,
    74% 95%,
    70% 92%,
    66% 97%,
    62% 93%,
    58% 96%,
    54% 91%,
    50% 95%,
    46% 92%,
    42% 97%,
    38% 93%,
    34% 96%,
    30% 91%,
    26% 95%,
    22% 92%,
    18% 97%,
    14% 93%,
    10% 96%,
    6% 92%,
    3% 95%,
    0% 91%
  );

  &::before {
    content: '';
    position: absolute;
    top: -7px;
    left: 50%;
    width: 64px;
    height: 14px;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.55);
    border-radius: 1px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(26, 47, 68, 0.14);
`;

const HeaderMonth = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(1.45rem, 5.5vw, 1.85rem);
  font-weight: 400;
  letter-spacing: 0.02em;
  text-transform: none;
  line-height: 1;
`;

const HeaderYear = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(1.45rem, 5.5vw, 1.85rem);
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1;
`;

const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  margin-top: 1rem;
`;

const DayCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  padding: 0.35rem 0.25rem 0.9rem;
  border-right: 1px solid rgba(26, 47, 68, 0.12);

  &:last-child {
    border-right: 0;
  }
`;

const Weekday = styled.span`
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-height: 2.1em;
  width: 100%;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(0.52rem, 2.1vw, 0.6rem);
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.muted};
  text-align: center;
  line-height: 1.25;
`;

const DaySlot = styled.div<{ $active?: boolean }>`
  position: relative;
  display: grid;
  place-items: center;
  width: ${({ $active }) => ($active ? '4rem' : '3rem')};
  height: ${({ $active }) => ($active ? '4rem' : '3rem')};
`;

const DayNum = styled.span<{ $active?: boolean }>`
  position: absolute;
  left: 50%;
  top: ${({ $active }) => ($active ? '48%' : '50%')};
  z-index: 1;
  transform: translate(-50%, -50%);
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ $active }) =>
    $active ? 'clamp(1.15rem, 4.5vw, 1.4rem)' : 'clamp(1.55rem, 6vw, 1.95rem)'};
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $active }) => ($active ? theme.colors.mossDeep : theme.colors.ink)};
  pointer-events: none;
`;

const HeartSvg = styled.svg`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  color: ${HEART};
`;

/** Кастомное "ручное" сердце: два независимых контура */
const HEART_OUTER_PATH =
  'M22.2 39.8C18.7 36.2 9.6 30.2 6.5 23.3 4.2 18.1 5.4 11.9 10.2 9.3c4.1-2.2 8.6-.7 11 3.1 2.2-3.9 6.8-5.7 11-3.3 4.9 2.7 6.2 8.7 3.8 13.9-3.3 7-12.7 13.2-13.8 16.8z';
const HEART_INNER_PATH =
  'M22.5 41.8C18.4 37.5 8.4 31 4.8 23.4 2 17.4 3.6 10.1 9 7.2c4.6-2.5 9.6-.9 12.3 3.3 2.5-4.4 7.8-6.4 12.6-3.7 5.6 3 7.2 10.1 4.5 16.2-3.8 7.9-14.4 14.8-15.9 18.8z';

export const Wedding2DateSection = ({ content }: Wedding2DateSectionProps) => {
  const weddingDate = new Date(content.weddingDate);
  const prevDate = addDays(weddingDate, -1);
  const nextDate = addDays(weddingDate, 1);
  const waiting = resolveWaitingLabel(content.classicLayout.waitingLabel);

  const month = format(weddingDate, 'LLLL', { locale: ru });
  const year = format(weddingDate, 'yyyy');

  const days = [
    {
      key: 'prev',
      weekday: format(prevDate, 'EEEE', { locale: ru }).toLocaleUpperCase('ru-RU'),
      day: format(prevDate, 'd'),
      active: false,
    },
    {
      key: 'main',
      weekday: format(weddingDate, 'EEEE', { locale: ru }).toLocaleUpperCase('ru-RU'),
      day: format(weddingDate, 'd'),
      active: true,
    },
    {
      key: 'next',
      weekday: format(nextDate, 'EEEE', { locale: ru }).toLocaleUpperCase('ru-RU'),
      day: format(nextDate, 'd'),
      active: false,
    },
  ];

  return (
    <DateSection $tone="sand" aria-label="Дата свадьбы">
      <SectionTitle>{waiting}</SectionTitle>
      <NotePaper>
        <Header>
          <HeaderMonth>{month}</HeaderMonth>
          <HeaderYear>{year}</HeaderYear>
        </Header>

        <WeekGrid>
          {days.map((col) => (
            <DayCol key={col.key}>
              <Weekday>{col.weekday}</Weekday>
              <DaySlot $active={col.active}>
                {col.active ? (
                  <HeartSvg viewBox="0 0 44 44" fill="none" aria-hidden>
                    <path
                      d={HEART_OUTER_PATH}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={HEART_INNER_PATH}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.05"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </HeartSvg>
                ) : null}
                <DayNum $active={col.active}>{col.day}</DayNum>
              </DaySlot>
            </DayCol>
          ))}
        </WeekGrid>
      </NotePaper>
    </DateSection>
  );
};
