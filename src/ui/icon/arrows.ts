import type { Glyph } from '@/ui/icon/glyph';

export const ARROWS_GLYPHS = {
  'seta-baixo': {
    rotate: 90,
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M9 20.5L12.5 24L9 27.5L5.5 24Z', fill: true },
          { d: 'M15 24H37' },
          { d: 'M27 13L38 24L27 35' },
        ],
      },
    ],
  },
  'seta-cima': {
    rotate: -90,
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M9 20.5L12.5 24L9 27.5L5.5 24Z', fill: true },
          { d: 'M15 24H37' },
          { d: 'M27 13L38 24L27 35' },
        ],
      },
    ],
  },
  'seta-direita': {
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M9 20.5L12.5 24L9 27.5L5.5 24Z', fill: true },
          { d: 'M15 24H37' },
          { d: 'M27 13L38 24L27 35' },
        ],
      },
    ],
  },
  'seta-esquerda': {
    rotate: 180,
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M9 20.5L12.5 24L9 27.5L5.5 24Z', fill: true },
          { d: 'M15 24H37' },
          { d: 'M27 13L38 24L27 35' },
        ],
      },
    ],
  },
  play: {
    layers: [
      { paths: [{ d: 'M24 4L44 24L24 44L4 24Z' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M19 15L32 24L19 33Z', fill: true }] },
    ],
  },
  menu: {
    layers: [
      { paths: [{ d: 'M8 13H40' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M8 24H40' }] },
      { paths: [{ d: 'M8 35H31' }, { d: 'M37.5 32L40.5 35L37.5 38L34.5 35Z', fill: true }] },
    ],
  },
  fechar: {
    layers: [
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M12 12L36 36M36 12L12 36' },
          { d: 'M24 20.8L27.2 24L24 27.2L20.8 24Z', fill: true },
        ],
      },
    ],
  },
} as const satisfies Record<string, Glyph>;
