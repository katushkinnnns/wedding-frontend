import gsap from 'gsap';
import { BIRD_SPRITE_FRAMES } from '@/templates/wedding1/assets';

export type SpriteController = {
  tween: gsap.core.Tween;
  setSpeed: (timeScale: number) => void;
  setFrame: (index: number) => void;
  stop: () => void;
};

type CreateBirdSpriteLoopOptions = {
  frameDuration?: number;
  startFrame?: number;
};

const setVisibleFrame = (frameElements: HTMLImageElement[], index: number) => {
  frameElements.forEach((element, frameIndex) => {
    element.style.opacity = frameIndex === index ? '1' : '0';
  });
};

export const preloadBirdSprites = () =>
  Promise.all(
    BIRD_SPRITE_FRAMES.map(
      (src) =>
        new Promise<void>((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve();
          image.onerror = () => reject(new Error(`Failed to load bird sprite: ${src}`));
          image.src = src;
        }),
    ),
  );

export const createBirdSpriteLoop = (
  frameElements: HTMLImageElement[],
  { frameDuration = 0.1, startFrame = 0 }: CreateBirdSpriteLoopOptions = {},
): SpriteController => {
  const frameCount = frameElements.length;
  const state = { frame: startFrame };
  setVisibleFrame(frameElements, startFrame);

  const tween = gsap.to(state, {
    frame: frameCount,
    duration: frameDuration * frameCount,
    repeat: -1,
    ease: 'none',
    onUpdate: () => {
      const index = Math.floor(state.frame) % frameCount;
      setVisibleFrame(frameElements, index);
    },
  });

  return {
    tween,
    setSpeed: (timeScale: number) => {
      tween.timeScale(Math.max(0.15, timeScale));
    },
    setFrame: (index: number) => {
      const safeIndex = ((index % frameCount) + frameCount) % frameCount;
      state.frame = safeIndex;
      setVisibleFrame(frameElements, safeIndex);
    },
    stop: () => {
      tween.kill();
    },
  };
};
