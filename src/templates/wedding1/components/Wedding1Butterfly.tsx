import { useEffect, useRef, type RefObject } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { BUTTERFLY_SPRITE_FRAMES } from '@/templates/wedding1/assets';
import { BUTTERFLY_ANIMATION_CONFIG } from '@/templates/wedding1/butterflyAnimation/config';
import {
  createButterflyFlightOnce,
  placeButterflyInCorridor,
} from '@/templates/wedding1/butterflyAnimation/createButterflyFlightLoop';
import { preloadButterflySprites } from '@/templates/wedding1/butterflyAnimation/sprite';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Wedding1ButterflyProps = {
  containerRef: RefObject<HTMLElement | null>;
  direction?: 'ltr' | 'rtl';
  isVisible?: boolean;
};

const ButterflyScene = styled.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
`;

const ButterflyMotion = styled.div<{ $width: number; $height: number }>`
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  width: ${({ $width }) => $width}px;
  height: ${({ $height }) => $height}px;
  visibility: hidden;
  opacity: 0;
`;

const ButterflyBob = styled.div`
  width: 100%;
  height: 100%;
`;

const ButterflySpriteStack = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;

const SpriteFrame = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
  will-change: opacity;
`;

const getSpriteFrameElements = (frameRefs: Array<HTMLImageElement | null>) =>
  frameRefs.filter((frame): frame is HTMLImageElement => frame !== null);

export const Wedding1Butterfly = ({
  containerRef,
  direction = 'rtl',
  isVisible = false,
}: Wedding1ButterflyProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLImageElement | null>>([]);
  const motionRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const hasStartedRef = useRef(false);

  const getElements = () => {
    const container = containerRef.current;
    const motion = motionRef.current;
    const bob = bobRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    const spriteFrames = getSpriteFrameElements(frameRefs.current);

    if (
      !container ||
      !motion ||
      !bob ||
      !path ||
      !svg ||
      spriteFrames.length !== BUTTERFLY_SPRITE_FRAMES.length
    ) {
      return null;
    }

    return {
      container,
      motion,
      bob,
      path,
      svg,
      spriteFrames,
    };
  };

  useEffect(() => {
    preloadButterflySprites().catch(() => {
      // Продолжаем даже если preload не удался.
    });
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const root = rootRef.current;
    if (!root) return;

    let disposed = false;
    let loopCleanup: (() => void) | null = null;
    let ctx: gsap.Context | null = null;

    let retryCount = 0;
    const maxRetries = 90;

    const startAnimation = () => {
      if (disposed || hasStartedRef.current) return;

      const elements = getElements();
      if (!elements) {
        if (retryCount < maxRetries) {
          retryCount += 1;
          requestAnimationFrame(startAnimation);
        }
        return;
      }

      hasStartedRef.current = true;
      loopCleanup?.();
      ctx?.revert();

      ctx = gsap.context(() => {
        if (prefersReducedMotion) {
          const reducedCleanup = placeButterflyInCorridor(
            {
              container: elements.container,
              motion: elements.motion,
              bob: elements.bob,
              path: elements.path,
              svg: elements.svg,
              spriteFrames: elements.spriteFrames,
            },
            direction,
          );
          loopCleanup = reducedCleanup;
          gsap.set(elements.motion, { opacity: 1 });
          return;
        }

        loopCleanup = createButterflyFlightOnce({
          container: elements.container,
          motion: elements.motion,
          bob: elements.bob,
          path: elements.path,
          svg: elements.svg,
          spriteFrames: elements.spriteFrames,
          direction,
        });

        gsap.set(elements.motion, { opacity: 1 });
      }, root);
    };

    startAnimation();

    return () => {
      disposed = true;
      loopCleanup?.();
      ctx?.revert();
    };
  }, [isVisible, containerRef, direction, prefersReducedMotion]);

  const { butterflyWidth, butterflyHeight } = BUTTERFLY_ANIMATION_CONFIG;

  return (
    <ButterflyScene ref={rootRef} aria-hidden>
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        <path ref={pathRef} fill="none" stroke="transparent" strokeWidth={1} />
      </svg>

      <ButterflyMotion
        ref={motionRef}
        $width={butterflyWidth}
        $height={butterflyHeight}
      >
        <ButterflyBob ref={bobRef}>
          <ButterflySpriteStack>
            {BUTTERFLY_SPRITE_FRAMES.map((src, index) => (
              <SpriteFrame
                key={src}
                ref={(node) => {
                  frameRefs.current[index] = node;
                }}
                src={src}
                alt=""
                aria-hidden
                draggable={false}
                decoding="async"
                loading="eager"
                style={{ opacity: index === 0 ? 1 : 0 }}
              />
            ))}
          </ButterflySpriteStack>
        </ButterflyBob>
      </ButterflyMotion>
    </ButterflyScene>
  );
};
