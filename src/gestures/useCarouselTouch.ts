import { useRef } from 'react';

import { touchPasses } from '@/gestures/drag';
import type { ClickGuard } from '@/gestures/useClickGuard';
import { useSelection, type CarouselHandle } from '@/selection/SelectionProvider';

interface CarouselGesture {
  readonly first: boolean;
  readonly last: boolean;
  readonly tap: boolean;
  readonly movement: readonly [number, number];
  readonly elapsedTime: number;
  readonly event: Event;
}

const CAROUSEL_SELECTOR = '[data-carousel]';

const stepFor = (dx: number) => (dx < 0 ? 1 : -1);

const insideCarousel = (event: Event) =>
  event.target instanceof Element && event.target.closest(CAROUSEL_SELECTOR) !== null;

const startsOnCarousel = (handle: CarouselHandle | null, gesture: CarouselGesture) => {
  const [dx, dy] = gesture.movement;
  if (!handle || gesture.tap || Math.abs(dx) <= Math.abs(dy)) return false;
  return insideCarousel(gesture.event) && handle.canStep(stepFor(dx));
};

const settle = (handle: CarouselHandle, gesture: CarouselGesture) => {
  const [dx] = gesture.movement;
  handle.release(touchPasses(dx, gesture.elapsedTime) ? stepFor(dx) : 0);
};

export const useCarouselTouch = (guard: ClickGuard) => {
  const { carouselRef } = useSelection();
  const active = useRef(false);

  return (gesture: CarouselGesture) => {
    const handle = carouselRef.current;
    if (gesture.first) active.current = startsOnCarousel(handle, gesture);
    if (!active.current || !handle) return false;
    if (gesture.last) {
      active.current = false;
      guard.mark();
      settle(handle, gesture);
      return true;
    }
    handle.follow(gesture.movement[0]);
    return true;
  };
};
