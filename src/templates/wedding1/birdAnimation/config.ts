export const BIRD_ANIMATION_CONFIG = {
  birdWidth: 108,
  birdHeight: 135,
  useBirdVideo: false,
  useBirdSprite: true,
  restFrameIndex: 6,
  spriteFrameDuration: 0.14,
  idleSpriteSpeed: 0.5,
  cruiseSpriteSpeed: 0.95,
  /** Угол «головой вверх» для PNG (0 = вертикально как в ассете) */
  uprightRotation: 0,
  initialPause: 0.4,
  headLookDuration: 0.32,
  preFlightFlapDuration: 0.9,
  flightDuration: 4.2,
  landingBrakeDuration: 0.9,
  settleDuration: 1.35,
  idleMinDelay: 5,
  idleMaxDelay: 8,
  flap: {
    slowDuration: 0.52,
    fastDuration: 0.14,
    cruiseDuration: 0.28,
    slowIntensity: 1.04,
    fastIntensity: 1.1,
    foldedScaleY: 0.9,
  },
} as const;

export const BIRD_EASE = {
  out: 'power2.out',
  inOut: 'sine.inOut',
  flight: 'sine.inOut',
  sine: 'sine.inOut',
} as const;
