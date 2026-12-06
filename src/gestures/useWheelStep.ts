import { useCallback, useRef, type WheelEvent } from 'react';

import { dragDirection } from '@/gestures/drag';
import { WHEEL } from '@/navigation/constants';
import { useNavigation } from '@/navigation/NavigationProvider';

const wheelDirection = (x: number, y: number) => {
  const horizontal = Math.abs(x) > Math.abs(y);
  const value = horizontal ? x : y;
  return Math.abs(value) >= WHEEL.threshold ? dragDirection(horizontal, -value) : null;
};

export const useWheelStep = () => {
  const { step, isBusy } = useNavigation();
  const total = useRef({ x: 0, y: 0, at: 0, lockedUntil: 0 });

  return useCallback(
    (event: WheelEvent) => {
      const sum = total.current;
      if (event.timeStamp - sum.at > WHEEL.windowMs) Object.assign(sum, { x: 0, y: 0 });
      Object.assign(sum, { x: sum.x + event.deltaX, y: sum.y + event.deltaY, at: event.timeStamp });
      if (isBusy() || event.timeStamp < sum.lockedUntil) return;
      const direction = wheelDirection(sum.x, sum.y);
      if (!direction) return;
      Object.assign(sum, { x: 0, y: 0, lockedUntil: event.timeStamp + WHEEL.lockMs });
      step(direction);
    },
    [step, isBusy],
  );
};
