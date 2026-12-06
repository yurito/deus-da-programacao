import type { Glyph } from '@/ui/icon/glyph';

export const SECTIONS_GLYPHS = {
  case: {
    layers: [
      {
        paths: [{ d: 'M18 15V9H30V15' }, { d: 'M6 15H42V36L36 42H6Z' }, { d: 'M6 24H18M30 24H42' }],
      },
      {
        group: 'zt-ic-no',
        paths: [
          { d: 'M19.0 20.0H29.0V30.0H19.0Z' },
          { d: 'M24 22.0L27.0 25L24 28.0L21.0 25Z', fill: true },
        ],
      },
    ],
  },
  contato: {
    layers: [
      { paths: [{ d: 'M8 8H40V30L36 34H22L14 41V34H8Z' }] },
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M17 18.4L19.6 21L17 23.6L14.4 21Z', fill: true },
          { d: 'M24 18.4L26.6 21L24 23.6L21.4 21Z', fill: true },
          { d: 'M31 18.4L33.6 21L31 23.6L28.4 21Z', fill: true },
        ],
      },
    ],
  },
  projeto: {
    layers: [
      {
        paths: [
          { d: 'M8 8H21V21H8Z' },
          { d: 'M27 8H40V17L36 21H27Z' },
          { d: 'M8 27H17L21 31V40H8Z' },
        ],
      },
      {
        group: 'zt-ic-no',
        paths: [
          { d: 'M27.0 27.0H40.0V40.0H27.0Z' },
          { d: 'M33.5 29.6L37.4 33.5L33.5 37.4L29.6 33.5Z', fill: true },
        ],
      },
    ],
  },
  trajetoria: {
    layers: [
      {
        paths: [
          { d: 'M15 5V43' },
          { d: 'M15 8L19 12L15 16L11 12Z', fill: true },
          { d: 'M15 20L19 24L15 28L11 24Z', fill: true },
          { d: 'M15 32L19 36L15 40L11 36Z', fill: true },
        ],
      },
      {
        group: 'zt-ic-a',
        paths: [{ d: 'M19 12H29L33 8' }, { d: 'M19 24H38' }, { d: 'M19 36H29L33 40' }],
      },
    ],
  },
  concluido: {
    layers: [
      {
        group: 'zt-ic-no',
        paths: [
          { d: 'M9.0 9.0H39.0V39.0H9.0Z' },
          { d: 'M24 15.0L33.0 24L24 33.0L15.0 24Z', fill: true },
        ],
      },
      { group: 'zt-ic-a', paths: [{ d: 'M4 24H9M39 24H44' }] },
    ],
  },
} as const satisfies Record<string, Glyph>;
