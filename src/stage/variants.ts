import type { Variants } from 'motion/react';

import { STAGE_MOTION, TIMING } from '@/navigation/constants';
import { isForward, isHorizontal } from '@/navigation/direction';
import type { Direction } from '@/navigation/map';

export interface StageCustom {
  readonly direction: Direction;
  readonly still: boolean;
}

const MS = 1000;
const STILL = { duration: TIMING.stillSwapMs / MS, ease: 'linear' } as const;

const shift = (direction: Direction, amount: string, towards: boolean) => {
  const negative = isForward(direction) !== towards;
  const value = negative ? `-${amount}` : amount;
  return isHorizontal(direction) ? { x: value, y: 0 } : { x: 0, y: value };
};

export const stageVariants: Variants = {
  enter: ({ direction, still }: StageCustom) =>
    still ? { opacity: 0 } : { opacity: 1, ...shift(direction, STAGE_MOTION.enterOffset, true) },
  center: ({ still }: StageCustom) => ({
    x: 0,
    y: 0,
    opacity: 1,
    transition: still ? STILL : { duration: TIMING.enterMs / MS, ease: STAGE_MOTION.easeOut },
  }),
  exit: ({ direction, still }: StageCustom) =>
    still ?
      { opacity: 0, transition: STILL }
    : {
        ...shift(direction, STAGE_MOTION.exitOffset, false),
        opacity: STAGE_MOTION.exitOpacity,
        transition: { duration: TIMING.swapMs / MS, ease: STAGE_MOTION.easeIn },
      },
};
