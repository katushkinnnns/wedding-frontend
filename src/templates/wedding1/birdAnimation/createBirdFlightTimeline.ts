import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { BIRD_ANIMATION_CONFIG, BIRD_EASE } from '@/templates/wedding1/birdAnimation/config';
import { createFlap, foldWings, type FlapController } from '@/templates/wedding1/birdAnimation/flap';
import { createBirdIdleLoop } from '@/templates/wedding1/birdAnimation/idle';
import { createBirdSpriteLoop, type SpriteController } from '@/templates/wedding1/birdAnimation/sprite';

gsap.registerPlugin(MotionPathPlugin);

type Point = { x: number; y: number };

export type BirdElements = {
  container: HTMLElement;
  motion: HTMLElement;
  tilt: HTMLElement;
  bob: HTMLElement;
  breath: HTMLElement;
  flap: HTMLElement;
  head: HTMLElement;
  tail: HTMLElement;
  path: SVGPathElement;
  svg: SVGSVGElement;
  spriteFrames: HTMLImageElement[];
};

type CreateBirdFlightTimelineOptions = {
  landingTarget: HTMLElement;
  /** Облако, из которого вылетает голубь */
  startOrigin?: HTMLElement | null;
  /** Зона инициалов — траектория её обходит */
  avoidZone?: HTMLElement | null;
  onComplete?: () => void;
};

const getRelativePoint = (el: HTMLElement, container: HTMLElement): Point => {
  const elRect = el.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();
  return {
    x: elRect.left - containerRect.left + elRect.width / 2,
    y: elRect.top - containerRect.top,
  };
};

const getRelativeRect = (el: HTMLElement, container: HTMLElement) => {
  const elRect = el.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();
  return {
    left: elRect.left - containerRect.left,
    top: elRect.top - containerRect.top,
    right: elRect.right - containerRect.left,
    bottom: elRect.bottom - containerRect.top,
    width: elRect.width,
    height: elRect.height,
  };
};

/** Вылет из облака справа → вниз в обход инициалов → посадка на слово */
const buildCloudToLandingPath = (
  start: Point,
  end: Point,
  containerWidth: number,
  avoidBottom = 0,
) => {
  const clearY = Math.max(avoidBottom + 12, start.y + (end.y - start.y) * 0.28);
  const sideX = Math.min(containerWidth * 0.94, Math.max(start.x, containerWidth * 0.72) + containerWidth * 0.06);

  const c1x = sideX;
  const c1y = clearY;
  const c2x = end.x + (sideX - end.x) * 0.35;
  const c2y = end.y - Math.max(28, (end.y - clearY) * 0.22);

  return `M ${start.x} ${start.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${end.x} ${end.y}`;
};

const setLayerDefaults = (elements: BirdElements) => {
  const layers = [
    elements.motion,
    elements.tilt,
    elements.bob,
    elements.breath,
    elements.flap,
    elements.head,
    elements.tail,
  ];

  gsap.set(layers, {
    transformOrigin: 'center center',
    force3D: true,
    willChange: 'transform',
  });
};

export const getBirdSizeForContainer = (containerWidth: number) => {
  const birdWidth = Math.round(Math.min(108, Math.max(76, containerWidth * 0.24)));
  const birdHeight = Math.round(birdWidth * (135 / 108));
  return { birdWidth, birdHeight };
};

export const getLandingPosition = (
  landingTarget: HTMLElement,
  container: HTMLElement,
  birdHeight: number,
) => {
  const end = getRelativePoint(landingTarget, container);
  // Центр слова по X; посадка «на» строку — лапки у верхней трети букв
  const landingX = end.x;
  const perchY = end.y + landingTarget.offsetHeight * 0.2;

  return {
    landingX,
    landingCenterY: perchY - birdHeight * 0.48,
  };
};

const applyBirdBoxSize = (
  elements: Pick<BirdElements, 'motion' | 'head'>,
  birdWidth: number,
  birdHeight: number,
) => {
  gsap.set(elements.motion, { width: birdWidth, height: birdHeight });
  gsap.set(elements.head, { width: birdWidth, height: birdHeight });
};

export const getBirdStartPoint = (
  container: HTMLElement,
  startOrigin?: HTMLElement | null,
): Point => {
  if (startOrigin) {
    const origin = getRelativeRect(startOrigin, container);
    return {
      // Чуть внутри облака — эффект «вылетает из облака»
      x: origin.left + origin.width * 0.42,
      y: origin.top + origin.height * 0.55,
    };
  }

  const width = container.getBoundingClientRect().width;
  const height = container.getBoundingClientRect().height;
  return {
    x: width * 0.82,
    y: height * 0.1,
  };
};

export const placeBirdAtStart = (
  elements: BirdElements,
  container: HTMLElement,
  startOrigin?: HTMLElement | null,
) => {
  setLayerDefaults(elements);
  const { birdWidth, birdHeight } = getBirdSizeForContainer(container.getBoundingClientRect().width);
  applyBirdBoxSize(elements, birdWidth, birdHeight);

  const start = getBirdStartPoint(container, startOrigin);
  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;

  gsap.set(elements.motion, {
    x: start.x,
    y: start.y,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
    opacity: 0,
    scale: 0.72,
    visibility: 'hidden',
  });
};

export const createBirdFlightTimeline = ({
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
  landingTarget,
  startOrigin,
  avoidZone,
  onComplete,
}: BirdElements & CreateBirdFlightTimelineOptions) => {
  const elements: BirdElements = {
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

  setLayerDefaults(elements);

  const useSprite = BIRD_ANIMATION_CONFIG.useBirdSprite;
  const useVideo = BIRD_ANIMATION_CONFIG.useBirdVideo;
  const useArtificialFlap = !useSprite && !useVideo;

  const containerRect = container.getBoundingClientRect();
  const width = containerRect.width;
  const height = containerRect.height;
  const { birdWidth, birdHeight } = getBirdSizeForContainer(width);
  applyBirdBoxSize(elements, birdWidth, birdHeight);

  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

  const start = getBirdStartPoint(container, startOrigin);
  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;
  const resolveLanding = () => getLandingPosition(landingTarget, container, birdHeight);
  let landing = resolveLanding();

  const avoidBottom = avoidZone
    ? getRelativeRect(avoidZone, container).bottom
    : height * 0.18;

  const pathData = buildCloudToLandingPath(
    start,
    {
      x: landing.landingX,
      y: landing.landingCenterY,
    },
    width,
    avoidBottom,
  );
  path.setAttribute('d', pathData);

  gsap.set(motion, {
    x: start.x,
    y: start.y,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
    opacity: 0,
    scale: 0.72,
    visibility: 'visible',
  });

  let flapController: FlapController | null = null;
  let spriteController: SpriteController | null = null;
  let idleCleanup: (() => void) | null = null;

  const snapToLanding = () => {
    landing = resolveLanding();
    gsap.set(motion, {
      x: landing.landingX,
      y: landing.landingCenterY,
      xPercent: -50,
      yPercent: -50,
      rotation: upright,
      opacity: 1,
      scale: 1,
    });
  };

  const master = gsap.timeline({
    defaults: { ease: BIRD_EASE.inOut, force3D: true },
    onComplete: () => {
      snapToLanding();

      spriteController?.setSpeed(BIRD_ANIMATION_CONFIG.idleSpriteSpeed);
      idleCleanup = createBirdIdleLoop({
        head,
        breath,
        tail,
        motion,
        spriteFrames,
        spriteController,
      });
      onComplete?.();
    },
  });

  // Появление из облака
  master.to(motion, {
    opacity: 1,
    scale: 1,
    duration: 0.55,
    ease: BIRD_EASE.out,
  });

  master.to({}, { duration: BIRD_ANIMATION_CONFIG.initialPause * 0.5 });

  if (useSprite && spriteFrames.length > 0) {
    master.add(() => {
      spriteController = createBirdSpriteLoop(spriteFrames, {
        frameDuration: BIRD_ANIMATION_CONFIG.spriteFrameDuration,
      });
      spriteController.setSpeed(0.45);
    });

    master.to(
      {},
      {
        duration: BIRD_ANIMATION_CONFIG.preFlightFlapDuration,
        ease: 'sine.inOut',
        onUpdate: function onSpriteRamp() {
          if (!spriteController) return;
          spriteController.setSpeed(0.45 + this.progress() * 0.45);
        },
      },
      '<0.05'
    );

    master.add(() => {
      spriteController?.setSpeed(BIRD_ANIMATION_CONFIG.cruiseSpriteSpeed);
    });
  } else if (useArtificialFlap) {
    master.add(() => {
      flapController = createFlap(flap, {
        duration: BIRD_ANIMATION_CONFIG.flap.slowDuration,
        intensity: BIRD_ANIMATION_CONFIG.flap.slowIntensity,
        rotation: 4,
      });
    });

    master.to({}, { duration: BIRD_ANIMATION_CONFIG.preFlightFlapDuration }, '<0.15');

    master.add(() => {
      flapController?.stop();
      flapController = createFlap(flap, {
        duration: BIRD_ANIMATION_CONFIG.flap.cruiseDuration,
        intensity: BIRD_ANIMATION_CONFIG.flap.fastIntensity,
        rotation: 6,
      });
      flapController.setSpeed(1.6);
    });
  } else {
    master.to({}, { duration: BIRD_ANIMATION_CONFIG.preFlightFlapDuration });
  }

  master.to(
    motion,
    {
      duration: BIRD_ANIMATION_CONFIG.flightDuration,
      ease: BIRD_EASE.flight,
      rotation: upright,
      motionPath: {
        path: pathData,
        alignOrigin: [0.5, 0.5],
        autoRotate: false,
      },
    },
    '<0.05'
  );

  if (useSprite && spriteFrames.length > 0) {
    master.to(
      {},
      {
        duration: BIRD_ANIMATION_CONFIG.landingBrakeDuration,
        ease: 'sine.inOut',
        onUpdate: function onLandingSlowdown() {
          if (!spriteController) return;
          const cruise = BIRD_ANIMATION_CONFIG.cruiseSpriteSpeed;
          const idle = BIRD_ANIMATION_CONFIG.idleSpriteSpeed;
          spriteController.setSpeed(cruise - (cruise - idle) * this.progress());
        },
      },
      `-=${BIRD_ANIMATION_CONFIG.landingBrakeDuration}`
    );
  }

  master.add(() => {
    snapToLanding();
  });

  return () => {
    master.kill();
    flapController?.stop();
    if (!idleCleanup) {
      spriteController?.stop();
    }
    idleCleanup?.();
    gsap.killTweensOf([motion, tilt, bob, breath, flap, head, tail]);
  };
};

export const placeBirdOnLanding = (elements: BirdElements, landingTarget: HTMLElement) => {
  setLayerDefaults(elements);
  const { birdWidth, birdHeight } = getBirdSizeForContainer(
    elements.container.getBoundingClientRect().width,
  );
  applyBirdBoxSize(elements, birdWidth, birdHeight);

  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;
  const { landingX, landingCenterY } = getLandingPosition(
    landingTarget,
    elements.container,
    birdHeight,
  );

  gsap.set(elements.motion, {
    x: landingX,
    y: landingCenterY,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
    opacity: 1,
    scale: 1,
    visibility: 'visible',
  });

  if (!BIRD_ANIMATION_CONFIG.useBirdVideo && !BIRD_ANIMATION_CONFIG.useBirdSprite) {
    foldWings(elements.flap, 0);
  }

  gsap.set(elements.head, { rotation: 0, scaleY: 1 });
  gsap.set(elements.tail, { rotation: 0 });
  gsap.set(elements.tilt, { rotation: 0 });
};
