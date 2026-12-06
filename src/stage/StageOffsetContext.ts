import { motionValue, type MotionValue } from 'motion/react';
import { createContext, use } from 'react';

interface StageMotion {
  readonly x: MotionValue<number>;
  readonly y: MotionValue<number>;
}

const STILL: StageMotion = { x: motionValue(0), y: motionValue(0) };

export const StageOffsetContext = createContext<StageMotion>(STILL);

export const useStageMotion = () => use(StageOffsetContext);
