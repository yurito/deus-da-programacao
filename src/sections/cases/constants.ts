import type { ArrowShape } from '@/sections/cases/Arrowhead';

export const FULL_ARROW: ArrowShape = {
  path: 'M0 0 L4 2 L0 4 Z',
  size: 5,
  refX: 2,
  refY: 2,
  userSpace: false,
};

export const SIDE_ARROW: ArrowShape = {
  path: 'M0 0 L7 3.5 L0 7 Z',
  size: 7,
  refX: 3,
  refY: 3.5,
  userSpace: true,
};
