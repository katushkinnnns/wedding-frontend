import { useCallback } from 'react';
import type { RefObject } from 'react';
import styled from 'styled-components';
import { useInView } from 'react-intersection-observer';
import { Wedding1Butterfly } from '@/templates/wedding1/components/Wedding1Butterfly';

type Wedding1ButterflyCorridorProps = {
  corridorRef: RefObject<HTMLDivElement | null>;
  direction?: 'ltr' | 'rtl';
  className?: string;
  compact?: boolean;
};

const Corridor = styled.div<{ $compact?: boolean }>`
  position: relative;
  width: 100%;
  min-height: ${({ $compact }) => ($compact ? '76px' : '88px')};
  overflow: hidden;
`;

export const Wedding1ButterflyCorridor = ({
  corridorRef,
  direction = 'rtl',
  className,
  compact = false,
}: Wedding1ButterflyCorridorProps) => {
  const { ref: inViewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.05,
    rootMargin: '0px',
  });

  const handleCorridorRef = useCallback(
    (node: HTMLDivElement | null) => {
      corridorRef.current = node;
      inViewRef(node);
    },
    [corridorRef, inViewRef],
  );

  return (
    <Corridor ref={handleCorridorRef} className={className} $compact={compact} aria-hidden>
      <Wedding1Butterfly containerRef={corridorRef} direction={direction} isVisible={inView} />
    </Corridor>
  );
};
