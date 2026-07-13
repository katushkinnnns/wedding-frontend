export const BUTTERFLY_ANIMATION_CONFIG = {
  butterflyWidth: 76,
  butterflyHeight: 76,
  /** Угол как в исходных PNG — без переворота по траектории */
  assetRotation: 0,
  spriteFrameDuration: 0.09,
  cruiseSpriteSpeed: 0.78,
  flightDuration: 9.5,
  bobDuration: 0.72,
  bobAmplitude: 5,
} as const;

export const BUTTERFLY_EASE = {
  flight: 'none',
  bob: 'sine.inOut',
} as const;
