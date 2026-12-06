import { GRID } from '@/navigation/constants';
import type { IconName } from '@/ui/icon/glyphs';

export const SECTIONS = ['inicio', 'sobre', 'projetos', 'trajetoria', 'cases', 'contato'] as const;

export type SectionId = (typeof SECTIONS)[number];

export type Direction = 'direita' | 'esquerda' | 'baixo' | 'cima';

export type SectionColor = 'clara' | 'marsala' | 'esmeralda' | 'egeu' | 'dourado' | 'ambar';

interface Node {
  readonly pos: readonly [number, number];
  readonly color: SectionColor;
  readonly icon: IconName;
  readonly neighbors: Partial<Record<Direction, SectionId>>;
}

export const MAP: Readonly<Record<SectionId, Node>> = {
  inicio: {
    pos: GRID.inicio,
    color: 'clara',
    icon: 'concluido',
    neighbors: { esquerda: 'projetos', direita: 'sobre', baixo: 'trajetoria' },
  },
  projetos: {
    pos: GRID.projetos,
    color: 'esmeralda',
    icon: 'projeto',
    neighbors: { direita: 'inicio' },
  },
  sobre: {
    pos: GRID.sobre,
    color: 'marsala',
    icon: 'seta-direita',
    neighbors: { esquerda: 'inicio' },
  },
  trajetoria: {
    pos: GRID.trajetoria,
    color: 'egeu',
    icon: 'trajetoria',
    neighbors: { cima: 'inicio', baixo: 'cases' },
  },
  cases: {
    pos: GRID.cases,
    color: 'dourado',
    icon: 'case',
    neighbors: { cima: 'trajetoria', baixo: 'contato' },
  },
  contato: { pos: GRID.contato, color: 'ambar', icon: 'contato', neighbors: { cima: 'cases' } },
};

export const DIRECTIONS: readonly Direction[] = ['cima', 'baixo', 'esquerda', 'direita'];

export const neighbor = (section: SectionId, direction: Direction) =>
  MAP[section].neighbors[direction];

export const directionBetween = (from: SectionId, to: SectionId): Direction => {
  const [fromX, fromY] = MAP[from].pos;
  const [toX, toY] = MAP[to].pos;
  if (toY !== fromY) return toY > fromY ? 'baixo' : 'cima';
  return toX > fromX ? 'direita' : 'esquerda';
};

export const isSection = (value: string): value is SectionId =>
  SECTIONS.some((section) => section === value);
