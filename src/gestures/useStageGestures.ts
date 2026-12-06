import { useEffect, type KeyboardEvent, type MouseEvent, type WheelEvent } from 'react';

import { useClickGuard } from '@/gestures/useClickGuard';
import { useKeyboardStep } from '@/gestures/useKeyboardStep';
import { usePointerDrag } from '@/gestures/usePointerDrag';
import { useTouchDrag } from '@/gestures/useTouchDrag';
import { useWheelStep } from '@/gestures/useWheelStep';
import { useLayout } from '@/layout/LayoutProvider';
import { useNavigation } from '@/navigation/NavigationProvider';
import type { StageOffset } from '@/stage/useStageOffset';

interface RootHandlers {
  readonly onKeyDown: (event: KeyboardEvent) => void;
  readonly onWheel: (event: WheelEvent) => void;
  readonly onClickCapture: (event: MouseEvent) => void;
}

export const useStageGestures = (offset: StageOffset) => {
  const { band } = useLayout();
  const { shown } = useNavigation().state;
  const guard = useClickGuard();
  const pointer = usePointerDrag(offset, guard);
  const touch = useTouchDrag(offset, guard);
  const onKeyDown = useKeyboardStep();
  const onWheel = useWheelStep();

  useEffect(() => {
    offset.reset();
  }, [shown, offset]);

  const drag = band.id === 'phone' ? touch.bind : pointer;
  const handlers: RootHandlers = { onKeyDown, onWheel, onClickCapture: guard.onClickCapture };
  return { props: { ...drag(), ...handlers }, peek: touch.peek };
};
