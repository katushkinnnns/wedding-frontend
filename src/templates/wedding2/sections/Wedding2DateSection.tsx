import { addDays, format } from 'date-fns';
import { ru } from 'date-fns/locale';
import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import { Section, SectionTitle } from '@/templates/wedding2/components/Wedding2Ui';

type Wedding2DateSectionProps = {
  content: SiteContent;
};

const DEFAULT_WAITING = 'Мы ждем Вас';
/** Тёплый уголь как на референсе */
const INK = '#2b2a28';
const LINE = '#2b2a28';
const NEUCHA = "'Neucha', 'Comic Sans MS', cursive";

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
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: visible;
  padding-top: 2rem;
  padding-bottom: 2.75rem;
`;

const CalendarBoard = styled.article`
  position: relative;
  width: min(100%, 360px);
  padding: 0.25rem 0 4.4rem;
  color: ${INK};
`;

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 0.15rem 0.7rem;
`;

const HeaderMonth = styled.p`
  margin: 0;
  font-family: ${NEUCHA};
  font-size: clamp(1.7rem, 6.5vw, 2.15rem);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.01em;
`;

const HeaderYear = styled.p`
  margin: 0;
  font-family: ${NEUCHA};
  font-size: clamp(1.7rem, 6.5vw, 2.15rem);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.01em;
`;

/** Таблица 3×2: вертикали сквозные, как на референсе */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: auto minmax(5.4rem, auto);
  border-top: 1px solid ${LINE};
`;

const WeekdayCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 0.25rem;
  border-bottom: 1px solid ${LINE};
  border-right: 1px solid ${LINE};

  &:nth-child(3) {
    border-right: 0;
  }
`;

const Weekday = styled.span`
  font-family: ${NEUCHA};
  font-size: clamp(0.72rem, 2.8vw, 0.88rem);
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-align: center;
  line-height: 1.25;
  color: ${INK};
`;

const DayCell = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  padding: 1.35rem 0.2rem 1.55rem;
  min-height: 6.1rem;
  border-right: 1px solid ${LINE};

  &:nth-child(6) {
    border-right: 0;
  }
`;

const DayNum = styled.span`
  position: relative;
  z-index: 1;
  font-family: ${NEUCHA};
  font-size: clamp(2.15rem, 8.5vw, 2.75rem);
  font-weight: 400;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: ${INK};
`;

/**
 * ЗАПОМНЕНО — рукописный овал v1:
 * rotate(28deg), 4.35×5.5rem, viewBox 0 0 48 72
 * (см. Wedding2DateOval.v1.backup.txt)
 *
 * ЗАПОМНЕНО — рукописный овал v2 (предыдущий):
 * rotate(-14deg), 4.6×5.2rem, viewBox 0 0 56 70, незамкнутый штрих
 */
const OvalSvg = styled.svg`
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 0;
  width: 3.9rem;
  height: 5.15rem;
  transform: translate(-50%, -52%) rotate(18deg);
  overflow: visible;
  pointer-events: none;
  color: ${INK};
`;

const WeddingMark = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0.05rem;
  width: 12rem;
  height: 5.4rem;
  transform: translateX(-50%);
  pointer-events: none;
`;

const WeddingLabel = styled.span`
  position: absolute;
  left: 50%;
  bottom: -0.15rem;
  transform: translateX(-50%);
  font-family: ${NEUCHA};
  font-size: clamp(1.25rem, 5vw, 1.55rem);
  font-weight: 400;
  line-height: 1;
  color: ${INK};
  white-space: nowrap;
`;

const ArrowSvg = styled.svg`
  position: absolute;
  left: 50%;
  bottom: 0.55rem;
  width: 6.4rem;
  height: 4.6rem;
  transform: translateX(-52%);
  overflow: visible;
  color: ${INK};
`;

/**
 * Овал как на референсе: вытянутый, наклон вправо,
 * два тонких пересекающихся рукописных штриха.
 */
const OvalMark = () => (
  <OvalSvg viewBox="0 0 52 76" fill="none" aria-hidden focusable="false">
    {/* Первый обвод — основная петля */}
    <path
      d="M27 7
         C38 6, 46.5 17, 47 32
         C47.5 48, 39 66, 26.5 68.5
         C13.5 71, 5.5 57, 5.5 39
         C5.5 22, 14 8.5, 27 7"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Второй обвод — чуть смещён, как повтор ручки */}
    <path
      d="M25.5 9.5
         C36 8, 44 18.5, 44.5 33.5
         C45 49, 37 64.5, 25 66.5
         C13.5 68.5, 7.5 55, 7.8 38
         C8 23, 15.5 11, 25.5 9.5"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity="0.85"
    />
    {/* Лёгкий «хвостик» пересечения сверху — эффект doodle */}
    <path
      d="M22 10.5 C24.5 7.5, 29.5 6.8, 33 9"
      stroke="currentColor"
      strokeWidth="0.85"
      strokeLinecap="round"
      fill="none"
      opacity="0.65"
    />
  </OvalSvg>
);

/**
 * Крупная волна с очень плавным переходом к наконечнику.
 */
const WeddingArrow = () => (
  <ArrowSvg viewBox="0 0 120 100" fill="none" aria-hidden focusable="false">
    <path
      d="M34 88
         C12 68, 36 58, 48 42
         C54 32, 58 24, 60 16
         C61 11.5, 61.4 8.5, 61.6 6"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M56.8 13.2 L61.7 5.6 L66.8 12.8"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </ArrowSvg>
);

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
      <CalendarBoard>
        <Header>
          <HeaderMonth>{month}</HeaderMonth>
          <HeaderYear>{year}</HeaderYear>
        </Header>

        <Grid>
          {days.map((col) => (
            <WeekdayCell key={`wd-${col.key}`}>
              <Weekday>{col.weekday}</Weekday>
            </WeekdayCell>
          ))}
          {days.map((col) => (
            <DayCell key={`day-${col.key}`}>
              {col.active ? <OvalMark /> : null}
              <DayNum>{col.day}</DayNum>
            </DayCell>
          ))}
        </Grid>

        <WeddingMark aria-hidden>
          <WeddingLabel>день свадьбы</WeddingLabel>
          <WeddingArrow />
        </WeddingMark>
      </CalendarBoard>
    </DateSection>
  );
};
