import type { ProjectId } from '@/sections/projects/data';

export interface GlyphArt {
  readonly turn: string;
  readonly stroke: string;
  readonly fill?: string;
  readonly movingStroke?: string;
  readonly movingFill?: string;
}

export const GLYPHS: Readonly<Record<ProjectId, GlyphArt>> = {
  sre: {
    turn: 'translateY(-5px) rotate(45deg)',
    stroke: 'M3 32H13L17 24L22 36L27 18L31 30H45',
    movingFill: 'M24 8H31V15H24Z',
  },
  vms: {
    turn: 'scale(0.72)',
    stroke: 'M5 41V27H19V41Z',
    fill: 'M12 31L15 34L12 37L9 34Z',
    movingStroke: 'M25 41V7H43V41Z',
  },
  nextgen: {
    turn: 'translateX(6px)',
    stroke: 'M6 10H42M6 24H42M6 38H42',
    movingFill: 'M14 6L18 10L14 14L10 10Z M24 20L28 24L24 28L20 24Z M34 34L38 38L34 42L30 38Z',
  },
  orchestrator: {
    turn: 'rotate(45deg)',
    stroke:
      'M12 24H22M22 24L36 10M22 24H36M22 24L36 38 M36 6H44V14H36Z M36 20H44V28H36Z M36 34H44V42H36Z',
    movingFill: 'M4 20H12V28H4Z',
  },
  ecosystem: {
    turn: 'rotate(90deg)',
    stroke: 'M8 6H40V42H8Z M8 15H18M8 22H22',
    movingFill: 'M30 20L36 26L30 32L24 26Z',
  },
};
