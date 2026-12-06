import type { Direction } from '@/navigation/map';
import type { IconName } from '@/ui/icon/glyphs';

export const ARROW_ICONS: Readonly<Record<Direction, IconName>> = {
  cima: 'seta-cima',
  baixo: 'seta-baixo',
  esquerda: 'seta-esquerda',
  direita: 'seta-direita',
};
