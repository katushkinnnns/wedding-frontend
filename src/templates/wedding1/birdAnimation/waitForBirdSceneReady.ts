import { preloadBirdSprites } from '@/templates/wedding1/birdAnimation/sprite';

const waitForNextPaint = () =>
  new Promise<void>((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });

export const waitForBirdSceneReady = async () => {
  await Promise.all([
    preloadBirdSprites(),
    document.fonts?.ready ?? Promise.resolve(),
  ]);

  await waitForNextPaint();
};
