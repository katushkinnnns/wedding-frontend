import { BIRD_ANIMATION_CONFIG } from '@/templates/wedding1/birdAnimation/config';
import { createBirdSpriteLoop, type SpriteController } from '@/templates/wedding1/birdAnimation/sprite';

type IdleElements = {
  head: HTMLElement;
  breath: HTMLElement;
  tail: HTMLElement;
  motion: HTMLElement;
  spriteFrames: HTMLImageElement[];
  spriteController?: SpriteController | null;
};

export const createBirdIdleLoop = (elements: IdleElements) => {
  if (BIRD_ANIMATION_CONFIG.useBirdSprite && elements.spriteFrames.length > 0) {
    const ownsSpriteController = !elements.spriteController;
    const spriteController =
      elements.spriteController ??
      createBirdSpriteLoop(elements.spriteFrames, {
        frameDuration: BIRD_ANIMATION_CONFIG.spriteFrameDuration,
      });

    spriteController.setSpeed(BIRD_ANIMATION_CONFIG.idleSpriteSpeed);

    return () => {
      if (ownsSpriteController) {
        spriteController.stop();
      }
    };
  }

  return () => undefined;
};
