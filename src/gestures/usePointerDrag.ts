import { useDrag } from '@use-gesture/react';

import { pointerFollow, pointerStep } from '@/gestures/drag';
import type { ClickGuard } from '@/gestures/useClickGuard';
import { useLayout } from '@/layout/LayoutProvider';
import { useNavigation } from '@/navigation/NavigationProvider';
import type { StageOffset } from '@/stage/useStageOffset';

export const usePointerDrag = (offset: StageOffset, guard: ClickGuard) => {
  const { scale } = useLayout();
  const { step, isBusy } = useNavigation();
  return useDrag(
    ({ first, last, tap, cancel, movement: [mx, my], velocity }) => {
      if (first && isBusy()) {
        cancel();
        return;
      }
      const movement = [mx / scale, my / scale] as const;
      if (!last) {
        offset.follow(...pointerFollow(...movement));
        return;
      }
      offset.release();
      if (tap) return;
      guard.mark();
      const direction = pointerStep(movement, velocity);
      if (direction) step(direction);
    },
    { filterTaps: true },
  );
};
