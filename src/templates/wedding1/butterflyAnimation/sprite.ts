import gsap from 'gsap';
import { BUTTERFLY_SPRITE_FRAMES } from '@/templates/wedding1/assets';

export type ButterflySpriteController = {
  tween: gsap.core.Tween;
  setSpeed: (timeScale: number) => void;
  setFrame: (index: number) => void;
  stop: () => void;
};

type CreateButterflySpriteLoopOptions = {
  frameDuration?: number;
  startFrame?: number;
};

const setCrossfadeFrames = (frameElements: HTMLImageElement[], cyclePosition: number) => {
  const frameCount = frameElements.length;
  const safePosition = ((cyclePosition % frameCount) + frameCount) % frameCount;
  const baseIndex = Math.floor(safePosition) % frameCount;
  const nextIndex = (baseIndex + 1) % frameCount;
  const blend = safePosition - Math.floor(safePosition);

  frameElements.forEach((element, frameIndex) => {
    if (frameIndex === baseIndex) {
      element.style.opacity = String(1 - blend);
      return;
    }

    if (frameIndex === nextIndex) {
      element.style.opacity = String(blend);
      return;
    }

    element.style.opacity = '0';
  });
};

const setVisibleFrame = (frameElements: HTMLImageElement[], index: number) => {
  setCrossfadeFrames(frameElements, index);
};

export const preloadButterflySprites = () =>
  Promise.all(
    BUTTERFLY_SPRITE_FRAMES.map(
      (src) =>
        new Promise<void>((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve();
          image.onerror = () => reject(new Error(`Failed to load butterfly sprite: ${src}`));
          image.src = src;
        }),
    ),
  );

export const createButterflySpriteLoop = (
  frameElements: HTMLImageElement[],
  { frameDuration = 0.08, startFrame = 0 }: CreateButterflySpriteLoopOptions = {},
): ButterflySpriteController => {
  const frameCount = frameElements.length;
  const state = { cycle: startFrame / frameCount };
  setCrossfadeFrames(frameElements, startFrame);

  const tween = gsap.to(state, {
    cycle: 1,
    duration: frameDuration * frameCount,
    repeat: -1,
    ease: 'none',
    onUpdate: () => {
      const cyclePosition = state.cycle * frameCount;
      setCrossfadeFrames(frameElements, cyclePosition);
    },
  });

  return {
    tween,
    setSpeed: (timeScale: number) => {
      tween.timeScale(Math.max(0.2, timeScale));
    },
    setFrame: (index: number) => {
      const safeIndex = ((index % frameCount) + frameCount) % frameCount;
      state.cycle = safeIndex / frameCount;
      setVisibleFrame(frameElements, safeIndex);
    },
    stop: () => {
      tween.kill();
    },
  };
};
