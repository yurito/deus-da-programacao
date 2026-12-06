export const TRACKS = {
  full: { step: 640, durationMs: 640, stillMs: 150, threshold: 210, dragStep: 420, wrap: false },
  laptop: { step: 548, durationMs: 720, stillMs: 0, threshold: 50, dragStep: 548, wrap: true },
  tablet: { step: 464, durationMs: 720, stillMs: 0, threshold: 50, dragStep: 464, wrap: true },
  phone: { step: 310, durationMs: 520, stillMs: 0, threshold: 90, dragStep: 310, wrap: false },
} as const;

export type Track = (typeof TRACKS)[keyof typeof TRACKS];

export const TRACK_DRAG = { activate: 10 } as const;

export const TRACK_WHEEL = { threshold: 30, lockMs: 600 } as const;

export const MS_PER_SECOND = 1000;
