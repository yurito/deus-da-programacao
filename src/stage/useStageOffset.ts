import { animate, useMotionValue, type MotionValue } from 'motion/react';
import { useCallback, useEffect, useMemo } from 'react';

import { STAGE_MOTION, TIMING } from '@/navigation/constants';
import { isForward, isHorizontal } from '@/navigation/direction';
import type { Bounce } from '@/navigation/state';

export interface StageOffset {
  readonly x: MotionValue<number>;
  readonly y: MotionValue<number>;
  readonly follow: (dx: number, dy: number) => void;
  readonly release: () => void;
  readonly reset: () => void;
}

const MS = 1000;
const SETTLE = { duration: 0.42, ease: STAGE_MOTION.spring } as const;

export const useStageOffset = (bounce: Bounce | null, still: boolean): StageOffset => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!bounce || still) return;
    const axis = isHorizontal(bounce.direction) ? x : y;
    const peak = (isForward(bounce.direction) ? -1 : 1) * STAGE_MOTION.bounceDistance;
    const controls = animate(axis, [0, peak, 0], {
      duration: TIMING.bounceMs / MS,
      times: [0, STAGE_MOTION.bouncePeak, 1],
      ease: STAGE_MOTION.spring,
    });
    return () => {
      controls.stop();
    };
  }, [bounce, still, x, y]);

  const follow = useCallback(
    (dx: number, dy: number) => {
      x.set(dx);
      y.set(dy);
    },
    [x, y],
  );

  const release = useCallback(() => {
    animate(x, 0, SETTLE);
    animate(y, 0, SETTLE);
  }, [x, y]);

  const reset = useCallback(() => {
    x.jump(0);
    y.jump(0);
  }, [x, y]);

  return useMemo(() => ({ x, y, follow, release, reset }), [x, y, follow, release, reset]);
};
