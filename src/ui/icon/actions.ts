import type { Glyph } from '@/ui/icon/glyph';

export const ACTIONS_GLYPHS = {
  copiar: {
    layers: [
      { paths: [{ d: 'M16 6H42V28L36 34H32' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M6 14H32V36L26 42H6Z' }] },
    ],
  },
  email: {
    layers: [
      { paths: [{ d: 'M6 12H42V36L38 40H6Z' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M6 12L24 26L42 12' }] },
      { paths: [{ d: 'M24 28.4L26.6 31L24 33.6L21.4 31Z', fill: true }] },
    ],
  },
  github: {
    layers: [
      { paths: [{ d: 'M9 19V8L17 14H31L39 8V19L42 24V33L35 40H13L6 33V24Z' }] },
      {
        group: 'zt-ic-a',
        paths: [
          { d: 'M18 24L21 27L18 30L15 27Z', fill: true },
          { d: 'M30 24L33 27L30 30L27 27Z', fill: true },
        ],
      },
      { paths: [{ d: 'M21 34H27' }] },
    ],
  },
  'link-externo': {
    layers: [
      { paths: [{ d: 'M21 10H8V40H38V27' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M27 8H40V21' }, { d: 'M40 8L22 26' }] },
    ],
  },
  linkedin: {
    layers: [
      { paths: [{ d: 'M14 6H42V34L34 42H6V14Z' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M15.5 12.3L18.7 15.5L15.5 18.7L12.3 15.5Z', fill: true }] },
      { paths: [{ d: 'M15.5 21V34' }, { d: 'M22 34V21M22 26L26 22H30L33 25V34' }] },
    ],
  },
  instagram: {
    layers: [
      { paths: [{ d: 'M15 6H33L42 15V33L33 42H15L6 33V15Z' }] },
      { paths: [{ d: 'M16 16H32V32H16Z' }] },
      { group: 'zt-ic-a', paths: [{ d: 'M28 12.5L30.5 15L28 17.5L25.5 15Z', fill: true }] },
    ],
  },
  recibo: {
    layers: [
      { paths: [{ d: 'M5 9H43', className: 'zt-rec-fenda' }] },
      {
        group: 'zt-rec-folha zt-ic-a',
        paths: [{ d: 'M12 9V40L16 36L20 40L24 36L28 40L32 36L36 40V9' }],
      },
      {
        paths: [
          { d: 'M17 16H31', className: 'zt-rec-linha' },
          { d: 'M17 22H31', className: 'zt-rec-linha' },
          { d: 'M17 28H25', className: 'zt-rec-linha' },
        ],
      },
      {
        group: 'zt-rec-no zt-ic-no',
        paths: [
          { d: 'M27.0 25.0H34.0V32.0H27.0Z' },
          { d: 'M30.5 26.4L32.6 28.5L30.5 30.6L28.4 28.5Z', fill: true },
        ],
      },
    ],
  },
  whatsapp: {
    layers: [
      { paths: [{ d: 'M17 6H31L40 15V29L31 38H20L10 43L12 35L8 31V15Z' }] },
      {
        group: 'zt-ic-a',
        paths: [
          {
            d: 'M17 14H21L23.5 19.5L20.5 22L26 27.5L28.5 24.5L34 27V31L31 34H27L15 22V17Z',
            fill: true,
          },
        ],
      },
    ],
  },
} as const satisfies Record<string, Glyph>;
