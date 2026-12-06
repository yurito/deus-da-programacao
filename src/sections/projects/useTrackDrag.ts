import { useRef, type KeyboardEvent, type PointerEvent, type WheelEvent } from 'react';

import { useClickGuard } from '@/gestures/useClickGuard';
import { useLayout } from '@/layout/LayoutProvider';
import { TRACK_DRAG, TRACK_WHEEL, type Track } from '@/sections/projects/constants';
import { stepsFor, type TrackControls } from '@/sections/projects/useTrack';
import { TAB_KEYS } from '@/ui/tabs/constants';

interface Press {
  readonly x: number;
  readonly pointer: number;
  active: boolean;
  shift: number;
}

const startPress = (event: PointerEvent<HTMLElement>): Press | null => {
  event.stopPropagation();
  if (event.button !== 0) return null;
  return { x: event.clientX, pointer: event.pointerId, active: false, shift: 0 };
};

const dragShift = (press: Press, event: PointerEvent<HTMLElement>, scale: number) => {
  const shift = (event.clientX - press.x) / scale;
  if (!press.active && Math.abs(shift) > TRACK_DRAG.activate) {
    press.active = true;
    event.currentTarget.setPointerCapture(press.pointer);
  }
  press.shift = shift;
  return press.active ? shift : null;
};

const useWheelLock = (controls: TrackControls) => {
  const lockedUntil = useRef(0);
  return (event: WheelEvent) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.stopPropagation();
    if (Math.abs(event.deltaX) <= TRACK_WHEEL.threshold) return;
    if (event.timeStamp < lockedUntil.current) return;
    lockedUntil.current = event.timeStamp + TRACK_WHEEL.lockMs;
    controls.move(Math.sign(event.deltaX));
  };
};

const keyStep = (controls: TrackControls) => (event: KeyboardEvent) => {
  const step = TAB_KEYS[event.key];
  if (step === undefined) return;
  event.preventDefault();
  event.stopPropagation();
  controls.move(step);
};

export const useTrackDrag = (track: Track, controls: TrackControls) => {
  const { scale } = useLayout();
  const press = useRef<Press | null>(null);
  const guard = useClickGuard();

  const end = (event: PointerEvent<HTMLElement>) => {
    event.stopPropagation();
    const done = press.current;
    press.current = null;
    if (!done?.active) return;
    guard.mark();
    const steps = stepsFor(done.shift, track);
    if (steps) controls.move(steps);
    else controls.rest();
  };

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      press.current = startPress(event);
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      event.stopPropagation();
      const shift = press.current && dragShift(press.current, event, scale);
      if (shift !== null) controls.follow(shift);
    },
    onPointerUp: end,
    onPointerCancel: end,
    onClickCapture: guard.onClickCapture,
    onWheel: useWheelLock(controls),
    onKeyDown: keyStep(controls),
  };
};
