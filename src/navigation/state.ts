import type { Direction, SectionColor, SectionId } from '@/navigation/map';

export interface Curtain {
  readonly direction: Direction;
  readonly color: SectionColor;
  readonly phase: 'a' | 'b';
}

export interface Bounce {
  readonly direction: Direction;
  readonly count: number;
}

export interface NavigationState {
  readonly section: SectionId;
  readonly shown: SectionId;
  readonly direction: Direction;
  readonly curtain: Curtain | null;
  readonly bounce: Bounce | null;
  readonly focusRequest: number;
}

export interface GoOptions {
  readonly direction?: Direction;
  readonly focus?: boolean;
  readonly push?: boolean;
}

export const nextPhase = (curtain: Curtain | null) => (curtain?.phase === 'a' ? 'b' : 'a');

export const initialState = (section: SectionId): NavigationState => ({
  section,
  shown: section,
  direction: 'baixo',
  curtain: null,
  bounce: null,
  focusRequest: 0,
});
