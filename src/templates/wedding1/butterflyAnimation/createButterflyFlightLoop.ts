import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import {
  BUTTERFLY_ANIMATION_CONFIG,
  BUTTERFLY_EASE,
} from '@/templates/wedding1/butterflyAnimation/config';
import {
  createButterflySpriteLoop,
  type ButterflySpriteController,
} from '@/templates/wedding1/butterflyAnimation/sprite';

gsap.registerPlugin(MotionPathPlugin);

type Point = { x: number; y: number };

export type ButterflyElements = {
  container: HTMLElement;
  motion: HTMLElement;
  bob: HTMLElement;
  path: SVGPathElement;
  svg: SVGSVGElement;
  spriteFrames: HTMLImageElement[];
};

type CreateButterflyFlightLoopOptions = {
  direction?: 'ltr' | 'rtl';
};

const buildFlightPath = (start: Point, control: Point, end: Point) => {
  const c1x = start.x + (control.x - start.x) * 0.42;
  const c1y = start.y + (control.y - start.y) * 0.35 - 6;
  const c2x = control.x + (end.x - control.x) * 0.58;
  const c2y = control.y + (end.y - control.y) * 0.35 + 4;

  return `M ${start.x} ${start.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${end.x} ${end.y}`;
};

const getCorridorGeometry = (container: HTMLElement, direction: 'ltr' | 'rtl') => {
  const { butterflyWidth, assetRotation } = BUTTERFLY_ANIMATION_CONFIG;
  const containerWidth = container.getBoundingClientRect().width;
  const containerHeight = container.getBoundingClientRect().height;
  const flyY = containerHeight / 2;
  const centerX = containerWidth / 2;

  const startX =
    direction === 'ltr' ? -butterflyWidth * 0.6 : containerWidth + butterflyWidth * 0.6;
  const endX =
    direction === 'ltr' ? containerWidth + butterflyWidth * 0.6 : -butterflyWidth * 0.6;

  const pathData = buildFlightPath(
    { x: startX, y: flyY },
    { x: centerX, y: flyY - 4 },
    { x: endX, y: flyY },
  );

  return {
    containerWidth,
    containerHeight,
    pathData,
    startX,
    flyY,
    rotation: assetRotation,
  };
};

export const createButterflyFlightOnce = ({
  container,
  motion,
  bob,
  path,
  svg,
  spriteFrames,
  direction = 'rtl',
}: ButterflyElements & CreateButterflyFlightLoopOptions) => {
  const {
    flightDuration,
    spriteFrameDuration,
    cruiseSpriteSpeed,
    bobDuration,
    bobAmplitude,
  } = BUTTERFLY_ANIMATION_CONFIG;

  const geometry = getCorridorGeometry(container, direction);

  svg.setAttribute('viewBox', `0 0 ${geometry.containerWidth} ${geometry.containerHeight}`);
  path.setAttribute('d', geometry.pathData);

  gsap.set([motion, bob], {
    transformOrigin: 'center center',
    force3D: true,
    willChange: 'transform',
  });

  gsap.set(motion, {
    x: geometry.startX,
    y: geometry.flyY,
    xPercent: -50,
    yPercent: -50,
    rotation: geometry.rotation,
    visibility: 'visible',
    opacity: 1,
  });

  gsap.set(bob, { y: 0 });

  const spriteController: ButterflySpriteController = createButterflySpriteLoop(spriteFrames, {
    frameDuration: spriteFrameDuration,
  });
  spriteController.setSpeed(cruiseSpriteSpeed);

  const bobTween = gsap.to(bob, {
    y: bobAmplitude,
    duration: bobDuration,
    repeat: -1,
    yoyo: true,
    ease: BUTTERFLY_EASE.bob,
  });

  const master = gsap.timeline({
    defaults: { ease: BUTTERFLY_EASE.flight, force3D: true },
    onComplete: () => {
      bobTween.kill();
      spriteController.stop();
      gsap.to(motion, {
        opacity: 0,
        duration: 0.5,
        ease: 'sine.out',
      });
    },
  });

  master.set(motion, {
    x: geometry.startX,
    y: geometry.flyY,
    xPercent: -50,
    yPercent: -50,
    rotation: geometry.rotation,
  });

  master.to(motion, {
    duration: flightDuration,
    ease: BUTTERFLY_EASE.flight,
    motionPath: {
      path: geometry.pathData,
      alignOrigin: [0.5, 0.5],
      autoRotate: false,
    },
  });

  return () => {
    master.kill();
    bobTween.kill();
    spriteController.stop();
    gsap.killTweensOf([motion, bob]);
  };
};

/** @deprecated Используйте createButterflyFlightOnce */
export const createButterflyFlightLoop = createButterflyFlightOnce;

export const placeButterflyInCorridor = (
  elements: ButterflyElements,
  direction: 'ltr' | 'rtl' = 'rtl',
) => {
  const geometry = getCorridorGeometry(elements.container, direction);
  const { spriteFrameDuration, cruiseSpriteSpeed } = BUTTERFLY_ANIMATION_CONFIG;

  gsap.set([elements.motion, elements.bob], {
    transformOrigin: 'center center',
    force3D: true,
  });

  gsap.set(elements.motion, {
    x: geometry.startX,
    y: geometry.flyY,
    xPercent: -50,
    yPercent: -50,
    rotation: geometry.rotation,
    visibility: 'visible',
    opacity: 1,
  });

  gsap.set(elements.bob, { y: 0 });

  const spriteController = createButterflySpriteLoop(elements.spriteFrames, {
    frameDuration: spriteFrameDuration,
  });
  spriteController.setSpeed(cruiseSpriteSpeed);

  return () => {
    spriteController.stop();
  };
};
