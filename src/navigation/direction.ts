import type { Direction } from '@/navigation/map';

export const isForward = (direction: Direction) => direction === 'direita' || direction === 'baixo';

export const isHorizontal = (direction: Direction) =>
  direction === 'direita' || direction === 'esquerda';
