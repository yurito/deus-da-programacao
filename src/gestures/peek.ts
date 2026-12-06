import type { Direction, SectionId } from '@/navigation/map';

export interface PeekState {
  readonly from: SectionId;
  readonly target: SectionId;
  readonly direction: Direction;
  readonly passed: boolean;
}

export const samePeek = (a: PeekState | null, b: PeekState | null) =>
  a?.from === b?.from && a?.target === b?.target && a?.passed === b?.passed;
