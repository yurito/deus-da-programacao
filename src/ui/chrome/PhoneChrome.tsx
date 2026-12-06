import type { PeekState } from '@/gestures/peek';
import type { StageOffset } from '@/stage/useStageOffset';
import { BottomBar } from '@/ui/chrome/BottomBar';
import { Peek } from '@/ui/chrome/Peek';

interface PhoneChromeProps {
  readonly peek: PeekState | null;
  readonly offset: StageOffset;
}

export const PhoneChrome = ({ peek, offset }: PhoneChromeProps) => (
  <>
    <Peek peek={peek} offset={offset} />
    <BottomBar />
  </>
);
