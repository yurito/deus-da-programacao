export const HALO_SIZES = {
  full: { size: 1200, radius: 500, item: 70 },
  laptop: { size: 680, radius: 306, item: 60 },
  tablet: { size: 560, radius: 246, item: 50 },
  phone: { size: 360, radius: 166, item: 34 },
  compact: { size: 250, radius: 116, item: 26 },
} as const;

export type HaloSize = (typeof HALO_SIZES)[keyof typeof HALO_SIZES];

export const PARALLAX_CENTER = 0.5;

export const PARALLAX_DIGITS = 3;

export const PHONE_DRAG_PARALLAX = { x: -0.32, y: -0.18 } as const;
