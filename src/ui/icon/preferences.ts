import type { Glyph } from '@/ui/icon/glyph';

export const PREFERENCES_GLYPHS = {
  ajustes: {
    layers: [
      { paths: [{ d: 'M6 14H42M6 24H42M6 34H42' }] },
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M16 9.5L20.5 14L16 18.5L11.5 14Z', fill: true },
          { d: 'M32 19.5L36.5 24L32 28.5L27.5 24Z', fill: true },
          { d: 'M22 29.5L26.5 34L22 38.5L17.5 34Z', fill: true },
        ],
      },
    ],
  },
  lua: {
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M30 6L19 9L11 16L8 26L12 35L20 41L30 42L39 37L30 35L23 31L19 24L20 16L25 10Z' },
        ],
      },
      { group: 'zt-ic-no', paths: [{ d: 'M37 12L40 15L37 18L34 15Z', fill: true }] },
    ],
  },
  sol: {
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          {
            d: 'M24 4V10M24 38V44M4 24H10M38 24H44M9.9 9.9L14.1 14.1M33.9 33.9L38.1 38.1M38.1 9.9L33.9 14.1M14.1 33.9L9.9 38.1',
          },
        ],
      },
      { paths: [{ d: 'M24 14L34 24L24 34L14 24Z' }] },
      { group: 'zt-ic-no', paths: [{ d: 'M24 20.5L27.5 24L24 27.5L20.5 24Z', fill: true }] },
    ],
  },
} as const satisfies Record<string, Glyph>;
