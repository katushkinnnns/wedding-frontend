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

const buildSmoothDescentPath = (start: Point, end: Point) => {
  const c1x = start.x + (end.x - start.x) * 0.28;
  const c1y = start.y + (end.y - start.y) * 0.22;
  const c2x = start.x + (end.x - start.x) * 0.72;
  const c2y = start.y + (end.y - start.y) * 0.78;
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

const getLandingPosition = (landingTarget: HTMLElement, container: HTMLElement, birdHeight: number) => {
  const end = getRelativePoint(landingTarget, container);
  const landingX = end.x;
  const landingAnchorY = end.y + landingTarget.offsetHeight * 0.55;

  return {
    landingX,
    landingCenterY: landingAnchorY - birdHeight * 0.5,
  };
};

export const getBirdStartPoint = (container: HTMLElement): Point => {
  const width = container.getBoundingClientRect().width;
  const height = container.getBoundingClientRect().height;
  return {
    x: width * 0.78,
    y: height * 0.08,
  };
};

export const placeBirdAtStart = (elements: BirdElements, container: HTMLElement) => {
  setLayerDefaults(elements);
  const start = getBirdStartPoint(container);
  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;

  gsap.set(elements.motion, {
    x: start.x,
    y: start.y,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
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

  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

  const start = getBirdStartPoint(container);
  const birdHeight = BIRD_ANIMATION_CONFIG.birdHeight;
  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;
  const landing = getLandingPosition(landingTarget, container, birdHeight);

  const pathData = buildSmoothDescentPath(start, {
    x: landing.landingX,
    y: landing.landingCenterY,
  });
  path.setAttribute('d', pathData);

  gsap.set(motion, {
    x: start.x,
    y: start.y,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
    visibility: 'visible',
  });

  let flapController: FlapController | null = null;
  let spriteController: SpriteController | null = null;
  let idleCleanup: (() => void) | null = null;

  const master = gsap.timeline({
    defaults: { ease: BIRD_EASE.inOut, force3D: true },
    onComplete: () => {
      gsap.set(motion, {
        x: landing.landingX,
        y: landing.landingCenterY,
        xPercent: -50,
        yPercent: -50,
        rotation: upright,
      });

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

  master.to({}, { duration: BIRD_ANIMATION_CONFIG.initialPause });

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
    gsap.set(motion, {
      x: landing.landingX,
      y: landing.landingCenterY,
      xPercent: -50,
      yPercent: -50,
      rotation: upright,
    });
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
  const birdHeight = BIRD_ANIMATION_CONFIG.birdHeight;
  const upright = BIRD_ANIMATION_CONFIG.uprightRotation;
  const { landingX, landingCenterY } = getLandingPosition(landingTarget, elements.container, birdHeight);

  gsap.set(elements.motion, {
    x: landingX,
    y: landingCenterY,
    xPercent: -50,
    yPercent: -50,
    rotation: upright,
    visibility: 'visible',
  });

  if (!BIRD_ANIMATION_CONFIG.useBirdVideo && !BIRD_ANIMATION_CONFIG.useBirdSprite) {
    foldWings(elements.flap, 0);
  }

  gsap.set(elements.head, { rotation: 0, scaleY: 1 });
  gsap.set(elements.tail, { rotation: 0 });
  gsap.set(elements.tilt, { rotation: 0 });
};
