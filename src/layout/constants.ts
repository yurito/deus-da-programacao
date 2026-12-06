export const BANDS = [
  { id: 'full', minWidth: 1600, width: 1920, height: 1080, topology: 'zt-tela-1920' },
  { id: 'laptop', minWidth: 1200, width: 1366, height: 768, topology: 'zt-tela-1366' },
  { id: 'tablet', minWidth: 720, width: 1024, height: 768, topology: 'zt-tela-960' },
  { id: 'phone', minWidth: 0, width: 390, height: 844, topology: 'zt-tela-390' },
] as const;

export const MAX_SCALE = 1.25;

export const PHONE_COMPACT_HEIGHT = 780;

export const SERVER_VIEWPORT = '1920x1080';
