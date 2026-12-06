export const GRID = {
  projetos: [-1, 0],
  inicio: [0, 0],
  sobre: [1, 0],
  trajetoria: [0, 1],
  cases: [0, 2],
  contato: [0, 3],
} as const;

export const TIMING = {
  swapMs: 450,
  endMs: 920,
  stillSwapMs: 150,
  stillEndMs: 320,
  focusDelayMs: 60,
  enterMs: 760,
  bounceMs: 520,
} as const;

export const WHEEL = {
  threshold: 60,
  windowMs: 220,
  lockMs: 1000,
} as const;

export const POINTER_DRAG = {
  follow: 0.35,
  maxFollow: 90,
  threshold: 140,
  velocity: 0.5,
  axisRatio: 1.2,
} as const;

export const TOUCH_DRAG = {
  lockDistance: 10,
  follow: 0.92,
  edgeFollow: 0.24,
  maxEdgeFollow: 44,
  threshold: 90,
  quickDistance: 28,
  velocity: 0.45,
} as const;

export const STAGE_MOTION = {
  enterOffset: '14%',
  exitOffset: '12%',
  exitOpacity: 0.45,
  bounceDistance: 26,
  bouncePeak: 0.3,
  easeIn: [0.7, 0, 0.84, 0],
  easeOut: [0.16, 1, 0.3, 1],
  spring: [0.34, 1.56, 0.64, 1],
} as const;
