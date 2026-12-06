import { useDrag } from '@use-gesture/react';
import { useCallback, useState } from 'react';

import { touchMove, touchPasses, type TouchMove } from '@/gestures/drag';
import { useCarouselTouch } from '@/gestures/useCarouselTouch';
import { samePeek, type PeekState } from '@/gestures/peek';
import type { ClickGuard } from '@/gestures/useClickGuard';
import { TOUCH_DRAG } from '@/navigation/constants';
import type { SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import type { StageOffset } from '@/stage/useStageOffset';

const peekFor = (from: SectionId, move: TouchMove): PeekState | null =>
  move.target ?
    {
      from,
      target: move.target,
      direction: move.direction,
      passed: Math.abs(move.distance) > TOUCH_DRAG.threshold,
    }
  : null;

export const useTouchDrag = (offset: StageOffset, guard: ClickGuard) => {
  const { state, go, isBusy } = useNavigation();
  const [peek, setPeek] = useState<PeekState | null>(null);
  const carousel = useCarouselTouch(guard);

  const showPeek = useCallback((next: PeekState | null) => {
    setPeek((current) => (samePeek(current, next) ? current : next));
  }, []);

  const settle = (move: TouchMove, elapsedMs: number) => {
    guard.mark();
    if (move.target && touchPasses(move.distance, elapsedMs)) {
      go(move.target, { direction: move.direction });
      return;
    }
    showPeek(null);
    offset.release();
  };

  const finish = (move: TouchMove, tap: boolean, elapsedMs: number) => {
    if (tap) {
      offset.release();
      return;
    }
    settle(move, elapsedMs);
  };

  const bind = useDrag(
    (gesture) => {
      const { first, last, tap, cancel, movement, elapsedTime } = gesture;
      if (first && isBusy()) {
        cancel();
        return;
      }
      if (carousel(gesture)) return;
      const move = touchMove(state.section, movement);
      if (last) {
        finish(move, tap, elapsedTime);
        return;
      }
      offset.follow(...move.shift);
      showPeek(peekFor(state.section, move));
    },
    { axis: 'lock', threshold: TOUCH_DRAG.lockDistance, filterTaps: true },
  );

  return { bind, peek: peek?.from === state.shown ? peek : null };
};
