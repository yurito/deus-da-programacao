import { POINTER_DRAG, TOUCH_DRAG } from '@/navigation/constants';
import { neighbor, type Direction, type SectionId } from '@/navigation/map';

type Pair = readonly [number, number];

const FORWARD: Readonly<Record<'x' | 'y', readonly [Direction, Direction]>> = {
  x: ['direita', 'esquerda'],
  y: ['baixo', 'cima'],
};

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

const onAxis = (horizontal: boolean, amount: number): Pair =>
  horizontal ? [amount, 0] : [0, amount];

export const dragDirection = (horizontal: boolean, distance: number) => {
  const [forward, back] = horizontal ? FORWARD.x : FORWARD.y;
  return distance < 0 ? forward : back;
};

export const pointerFollow = (dx: number, dy: number): Pair => {
  const horizontal = Math.abs(dx) > Math.abs(dy);
  const distance = horizontal ? dx : dy;
  return onAxis(horizontal, clamp(distance * POINTER_DRAG.follow, POINTER_DRAG.maxFollow));
};

const axisStep = (horizontal: boolean, [distance, other]: Pair, speed: number) => {
  const size = Math.abs(distance);
  if (size <= Math.abs(other) * POINTER_DRAG.axisRatio) return null;
  if (size <= POINTER_DRAG.threshold && speed <= POINTER_DRAG.velocity) return null;
  return dragDirection(horizontal, distance);
};

export const pointerStep = (movement: Pair, velocity: Pair) => {
  const [dx, dy] = movement;
  const [vx, vy] = velocity;
  return axisStep(true, [dx, dy], vx) ?? axisStep(false, [dy, dx], vy);
};

export interface TouchMove {
  readonly direction: Direction;
  readonly distance: number;
  readonly target: SectionId | undefined;
  readonly shift: Pair;
}

export const touchMove = (section: SectionId, movement: Pair): TouchMove => {
  const [dx, dy] = movement;
  const horizontal = Math.abs(dx) > Math.abs(dy);
  const distance = horizontal ? dx : dy;
  const direction = dragDirection(horizontal, distance);
  const target = neighbor(section, direction);
  const amount =
    target ?
      distance * TOUCH_DRAG.follow
    : clamp(distance * TOUCH_DRAG.edgeFollow, TOUCH_DRAG.maxEdgeFollow);
  return { direction, distance, target, shift: onAxis(horizontal, amount) };
};

export const touchPasses = (distance: number, elapsedMs: number) => {
  const size = Math.abs(distance);
  const quick =
    size > TOUCH_DRAG.quickDistance && size / Math.max(1, elapsedMs) > TOUCH_DRAG.velocity;
  return size > TOUCH_DRAG.threshold || quick;
};
