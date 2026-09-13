import styled from 'styled-components';
import type { SiteContent } from '@/lib/schemas';
import {
  Section,
  SectionTitle,
} from '@/templates/wedding2/components/Wedding2Ui';
import { W2_ASSETS } from '@/templates/wedding2/assets';

type Wedding2TimingSectionProps = {
  content: SiteContent;
};

const PROGRAM = [
  { time: '15:00', title: 'Фуршет', icon: W2_ASSETS.timingGlasses, alt: 'Фуршет — бокалы' },
  { time: '16:00', title: 'Бракосочетание', icon: W2_ASSETS.timingRing, alt: 'Бракосочетание — кольцо' },
  { time: '17:00', title: 'Банкет', icon: W2_ASSETS.timingCake, alt: 'Банкет — торт' },
] as const;

const Track = styled.div`
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 0.5rem 0.35rem 0.75rem;
`;

const IconsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-bottom: 0.55rem;
`;

const IconSlot = styled.div`
  display: grid;
  place-items: center;
  height: 4.25rem;
`;

const TimingIcon = styled.img`
  width: 4rem;
  height: 4rem;
  object-fit: contain;
  display: block;
  user-select: none;
  pointer-events: none;
`;

/** ○——♡——♡——♡——○ линии касаются кружков и сердечек */
const Connector = styled.div`
  width: 100%;
  position: relative;
  height: 22px;
  margin-bottom: 0.65rem;
`;

const EndDot = styled.span`
  position: absolute;
  width: 9px;
  height: 9px;
  border: 1.4px solid #2c2c2c;
  border-radius: 50%;
  background: transparent;
  box-sizing: border-box;
  top: 50%;
  transform: translateY(-50%);
`;

const Line = styled.span`
  position: absolute;
  top: 50%;
  left: 11px;
  right: 11px;
  height: 1.2px;
  min-width: 0;
  background: #2c2c2c;
  transform: translateY(-50%);
`;

const Heart = styled.span`
  position: absolute;
  display: grid;
  place-items: center;
  width: 15px;
  height: 13px;
  color: #2c2c2c;
  background: #ffffff;
  top: 50%;
  transform: translate(-50%, -50%);

  svg {
    width: 13px;
    height: 13px;
    display: block;
  }
`;

const LabelsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
`;

const ConnectorHeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
    {/* внешний "ручной" контур */}
    <path
      d="M12.1 20.1
         C9.6 17.3 5.7 14.6 5.6 10.7
         C5.5 8.3 7.1 6.6 9.2 6.6
         C10.5 6.6 11.4 7.2 12 8.4
         C12.8 7.1 13.9 6.5 15.3 6.6
         C17.7 6.8 19 8.8 18.7 11.1
         C18.2 14.9 15.1 17.2 12.1 20.1Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* внутренний "ручной" контур: другая траектория, не scale-копия */}
    <path
      d="M12 18.9
         C9.9 16.6 6.8 14.2 6.8 10.9
         C6.8 9 8 7.6 9.8 7.6
         C10.9 7.6 11.7 8.1 12.2 9.1
         C12.9 8.1 13.8 7.6 14.9 7.7
         C16.9 7.9 18 9.5 17.8 11.4
         C17.4 14.5 14.8 16.5 12 18.9Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Label = styled.div`
  text-align: center;
`;

const Time = styled.span`
  display: block;
  margin: 0 0 0.1rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.25;
  color: #2c2c2c;
`;

const ItemTitle = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: clamp(1.15rem, 4.2vw, 1.35rem);
  font-weight: 400;
  line-height: 1.2;
  color: #5f87a3;
`;

export const Wedding2TimingSection = ({ content }: Wedding2TimingSectionProps) => {
  const label = content.classicLayout.timingLabel || 'План дня';

  return (
    <Section $tone="sand" aria-label="План дня">
      <SectionTitle>{label}</SectionTitle>
      <Track>
        <IconsRow>
          {PROGRAM.map((item) => (
            <IconSlot key={`icon-${item.title}`}>
              <TimingIcon
                src={item.icon}
                alt={item.alt}
                width={64}
                height={64}
                decoding="async"
              />
            </IconSlot>
          ))}
        </IconsRow>

        <Connector aria-hidden>
          <EndDot style={{ left: 0 }} />
          <Line />

          {/* центры на одной вертикали с иконками в 3 колонках */}
          <Heart style={{ left: '16.666%' }}>
            <ConnectorHeartIcon />
          </Heart>

          <Heart style={{ left: '50%' }}>
            <ConnectorHeartIcon />
          </Heart>

          <Heart style={{ left: '83.333%' }}>
            <ConnectorHeartIcon />
          </Heart>

          <EndDot style={{ right: 0 }} />
        </Connector>

        <LabelsRow>
          {PROGRAM.map((item) => (
            <Label key={item.title}>
              <Time>{item.time}</Time>
              <ItemTitle>{item.title}</ItemTitle>
            </Label>
          ))}
        </LabelsRow>
      </Track>
    </Section>
  );
};
