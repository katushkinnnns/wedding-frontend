import gsap from 'gsap';

export type FlapController = {
  tween: gsap.core.Tween;
  setSpeed: (timeScale: number) => void;
  stop: () => void;
};

type CreateFlapOptions = {
  duration?: number;
  intensity?: number;
  rotation?: number;
};

export const createFlap = (
  target: gsap.TweenTarget,
  { duration = 0.45, intensity = 1.05, rotation = 5 }: CreateFlapOptions = {}
): FlapController => {
  gsap.set(target, {
    transformOrigin: 'center center',
    force3D: true,
    willChange: 'transform',
  });

  const tween = gsap.to(target, {
    scaleY: intensity,
    rotation,
    duration,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
    transformOrigin: 'center center',
    force3D: true,
  });

  return {
    tween,
    setSpeed: (timeScale) => {
      tween.timeScale(timeScale);
    },
    stop: () => {
      tween.kill();
    },
  };
};

export const foldWings = (target: gsap.TweenTarget, duration = 0.45) =>
  gsap.to(target, {
    scaleY: 0.9,
    rotation: -3,
    duration,
    ease: 'power2.out',
    transformOrigin: 'center center',
    force3D: true,
  });
