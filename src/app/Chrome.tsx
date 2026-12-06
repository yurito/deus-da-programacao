import type { PeekState } from '@/gestures/peek';
import { useLayout } from '@/layout/LayoutProvider';
import type { StageOffset } from '@/stage/useStageOffset';
import { DesktopChrome } from '@/ui/chrome/DesktopChrome';
import { PhoneChrome } from '@/ui/chrome/PhoneChrome';
import { SideChrome } from '@/ui/chrome/SideChrome';

interface ChromeProps {
  readonly peek: PeekState | null;
  readonly offset: StageOffset;
}

export const Chrome = ({ peek, offset }: ChromeProps) => {
  const { band } = useLayout();
  if (band.id === 'full') return <DesktopChrome />;
  if (band.id === 'phone') return <PhoneChrome peek={peek} offset={offset} />;
  return <SideChrome />;
};
