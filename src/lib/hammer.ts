import Hammer from 'hammerjs';

export { Hammer };

export const HAMMER_DIRECTION = {
  NONE: Hammer.DIRECTION_NONE,
  LEFT: Hammer.DIRECTION_LEFT,
  RIGHT: Hammer.DIRECTION_RIGHT,
  UP: Hammer.DIRECTION_UP,
  DOWN: Hammer.DIRECTION_DOWN,
  HORIZONTAL: Hammer.DIRECTION_HORIZONTAL,
  VERTICAL: Hammer.DIRECTION_VERTICAL,
  ALL: Hammer.DIRECTION_ALL,
} as const;

export type HammerGestureEvent = HammerInput;
