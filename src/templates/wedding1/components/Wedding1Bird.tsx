import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { BIRD_SPRITE_FRAMES, W1_ASSETS } from '@/templates/wedding1/assets';
import { BIRD_ANIMATION_CONFIG } from '@/templates/wedding1/birdAnimation/config';
import {
  createBirdFlightTimeline,
  placeBirdAtStart,
  placeBirdOnLanding,
} from '@/templates/wedding1/birdAnimation/createBirdFlightTimeline';
import { createBirdIdleLoop } from '@/templates/wedding1/birdAnimation/idle';
import { waitForBirdSceneReady } from '@/templates/wedding1/birdAnimation/waitForBirdSceneReady';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Wedding1BirdProps = {
  landingTargetRef: RefObject<HTMLElement | null>;
  containerRef: RefObject<HTMLElement | null>;
  /** Облако, из которого вылетает голубь */
  startOriginRef?: RefObject<HTMLElement | null>;
  /** Зона инициалов — не пересекать полётом */
  avoidZoneRef?: RefObject<HTMLElement | null>;
  /** Стартовать полёт только когда слово «Приглашение» уже в финальной позиции */
  isLandingReady?: boolean;
};

const getSpriteFrameElements = (frameRefs: Array<HTMLImageElement | null>) =>
  frameRefs.filter((frame): frame is HTMLImageElement => frame !== null);

const waitForLandingTargetLayout = async (landingTarget: HTMLElement) => {
  const measure = () => {
    const rect = landingTarget.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  if (measure()) {
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => resolve());
      });
    });
    return;
  }

  await new Promise<void>((resolve) => {
    let attempts = 0;
    const tick = () => {
      attempts += 1;
      if (measure() || attempts > 40) {
        resolve();
        return;
      }
      window.requestAnimationFrame(tick);
    };
    tick();
  });
};

export const Wedding1Bird = ({
  landingTargetRef,
  containerRef,
  startOriginRef,
  avoidZoneRef,
  isLandingReady = true,
}: Wedding1BirdProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLImageElement | null>>([]);
  const hasLandedRef = useRef(false);

  const motionRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLDivElement>(null);
  const breathRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const getElements = () => {
    const container = containerRef.current;
    const motion = motionRef.current;
    const tilt = tiltRef.current;
    const bob = bobRef.current;
    const breath = breathRef.current;
    const flap = flapRef.current;
    const head = headRef.current;
    const tail = tailRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    const spriteFrames = getSpriteFrameElements(frameRefs.current);

    if (
      !container ||
      !motion ||
      !tilt ||
      !bob ||
      !breath ||
      !flap ||
      !head ||
      !tail ||
      !path ||
      !svg ||
      (BIRD_ANIMATION_CONFIG.useBirdSprite && spriteFrames.length !== BIRD_SPRITE_FRAMES.length)
    ) {
      return null;
    }

    return {
      container,
      motion,
      tilt,
      bob,
      breath,
      flap,
      head,
      tail,
      path,
      svg,
      spriteFrames,
    };
  };

  useEffect(() => {
    if (!isLandingReady) return;

    const container = containerRef.current;
    const landingTarget = landingTargetRef.current;
    const root = rootRef.current;

    if (!container || !landingTarget || !root) return;

    let disposed = false;
    let timelineCleanup: (() => void) | null = null;
    let idleCleanup: (() => void) | null = null;
    let ctx: gsap.Context | null = null;
    hasLandedRef.current = false;

    const startAnimation = () => {
      if (disposed) return;

      const elements = getElements();
      if (!elements) return;

      const startOrigin = startOriginRef?.current ?? null;
      const avoidZone = avoidZoneRef?.current ?? null;

      placeBirdAtStart(elements, elements.container, startOrigin);

      ctx = gsap.context(() => {
        if (prefersReducedMotion) {
          placeBirdOnLanding(elements, landingTarget);
          hasLandedRef.current = true;
          idleCleanup = createBirdIdleLoop({
            head: elements.head,
            breath: elements.breath,
            tail: elements.tail,
            motion: elements.motion,
            spriteFrames: elements.spriteFrames,
          });
          return;
        }

        timelineCleanup = createBirdFlightTimeline({
          ...elements,
          landingTarget,
          startOrigin,
          avoidZone,
          onComplete: () => {
            hasLandedRef.current = true;
          },
        });
      }, root);
    };

    const init = async () => {
      try {
        await waitForBirdSceneReady();
        await waitForLandingTargetLayout(landingTarget);
      } catch {
        // Продолжаем даже если preload не удался.
      }

      if (disposed) return;
      startAnimation();
    };

    init();

    const handleRelayout = () => {
      if (disposed || !hasLandedRef.current) return;
      const elements = getElements();
      const target = landingTargetRef.current;
      if (!elements || !target) return;
      placeBirdOnLanding(elements, target);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleRelayout();
    });
    resizeObserver.observe(container);
    resizeObserver.observe(landingTarget);
    window.addEventListener('orientationchange', handleRelayout);

    return () => {
      disposed = true;
      timelineCleanup?.();
      idleCleanup?.();
      ctx?.revert();
      resizeObserver.disconnect();
      window.removeEventListener('orientationchange', handleRelayout);
    };
  }, [containerRef, landingTargetRef, startOriginRef, avoidZoneRef, prefersReducedMotion, isLandingReady]);

  const renderBirdVisual = () => {
    if (BIRD_ANIMATION_CONFIG.useBirdSprite) {
      return BIRD_SPRITE_FRAMES.map((src, index) => (
        <img
          key={src}
          ref={(node) => {
            frameRefs.current[index] = node;
          }}
          src={src}
          alt=""
          aria-hidden
          draggable={false}
          width={346}
          height={432}
          decoding="async"
          loading="eager"
          className="bird-sprite-frame"
          style={{ opacity: index === 0 ? 1 : 0 }}
        />
      ));
    }

    return (
      <img
        src={W1_ASSETS.bird}
        alt=""
        className="h-auto w-full select-none"
        draggable={false}
        loading="eager"
      />
    );
  };

  return (
    <div
      ref={rootRef}
      className="bird-scene pointer-events-none absolute inset-0 z-30 overflow-hidden"
      aria-hidden
    >
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        <path ref={pathRef} fill="none" stroke="transparent" strokeWidth={1} />
      </svg>

      <div
        ref={motionRef}
        className="bird-motion absolute left-0 top-0 z-30"
        style={{
          width: BIRD_ANIMATION_CONFIG.birdWidth,
          height: BIRD_ANIMATION_CONFIG.birdHeight,
          visibility: 'hidden',
        }}
      >
        <div ref={tiltRef} className="bird-tilt h-full w-full">
          <div ref={bobRef} className="bird-bob h-full w-full">
            <div ref={breathRef} className="bird-breath h-full w-full">
              <div ref={tailRef} className="bird-tail h-full w-full">
                <div ref={flapRef} className="bird-flap h-full w-full">
                  <div
                    ref={headRef}
                    className="bird-head relative h-full w-full"
                    style={{
                      width: BIRD_ANIMATION_CONFIG.birdWidth,
                      height: BIRD_ANIMATION_CONFIG.birdHeight,
                    }}
                  >
                    {renderBirdVisual()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
