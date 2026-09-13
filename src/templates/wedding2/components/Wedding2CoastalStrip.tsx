import type { ReactNode } from 'react';
import styled from 'styled-components';
import { W2_ASSETS } from '@/templates/wedding2/assets';
import { Wedding2TornEdge } from '@/templates/wedding2/components/Wedding2TornEdge';

type Wedding2CoastalStripProps = {
  variant: 'top' | 'bottom';
  children?: ReactNode;
};

/** Высота разрыва — рваный край чуть выше */
const STRIP_H = 'clamp(360px, 64vh, 580px)';

const FullBleed = styled.div`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
`;

const TopStrip = styled.div`
  position: relative;
  width: 100%;
  flex-shrink: 0;
`;

const BottomStrip = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`;

/**
 * Окно обрезает фото только снизу (overflow), ширина — 100% без кропа по бокам.
 * Низ сдвигает то же фото на -STRIP_H = строгое продолжение.
 */
const PhotoWindow = styled.div`
  position: relative;
  width: 100%;
  height: ${STRIP_H};
  overflow: hidden;
`;

const PhotoImg = styled.img<{ $part: 'top' | 'bottom' }>`
  display: block;
  width: 100%;
  height: auto;
  max-width: none;
  margin: 0;
  margin-top: ${({ $part }) => ($part === 'top' ? '0' : `calc(-1 * ${STRIP_H})`)};
`;

const TopOverlay = styled.div`
  position: absolute;
  inset: 0 0 2.5rem;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(4.5rem, 14vw, 7rem) 1.5rem 1.5rem;
  pointer-events: none;
`;

const BottomBody = styled.div`
  position: relative;
  width: 100%;
  height: ${STRIP_H};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2.5rem, 7vw, 4rem) 1.5rem;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      180deg,
      rgba(201, 220, 232, 0.1) 0%,
      rgba(15, 40, 64, 0.28) 100%
    );
    pointer-events: none;
  }
`;

const BottomPhotoLayer = styled(PhotoWindow)`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const BottomContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
`;

const WAVE_FILL = '#ffffff';

/** Верхний/нижний фрагмент морского фона с рваным краем */
export const Wedding2CoastalStrip = ({ variant, children }: Wedding2CoastalStripProps) => {
  if (variant === 'top') {
    return (
      <FullBleed>
        <TopStrip>
          <PhotoWindow>
            <PhotoImg $part="top" src={W2_ASSETS.coastalBg} alt="" draggable={false} aria-hidden />
            <Wedding2TornEdge position="bottom" $fill={WAVE_FILL} />
            {children ? <TopOverlay>{children}</TopOverlay> : null}
          </PhotoWindow>
        </TopStrip>
      </FullBleed>
    );
  }

  return (
    <FullBleed>
      <BottomStrip aria-label={children ? undefined : 'Морской фон'}>
        <BottomBody>
          <BottomPhotoLayer aria-hidden>
            <PhotoImg $part="bottom" src={W2_ASSETS.coastalBg} alt="" draggable={false} />
            <Wedding2TornEdge position="top" $fill={WAVE_FILL} />
          </BottomPhotoLayer>
          {children ? <BottomContent>{children}</BottomContent> : null}
        </BottomBody>
      </BottomStrip>
    </FullBleed>
  );
};
