import { useI18n } from '@/i18n/I18nProvider';
import type { TrackControls } from '@/sections/projects/useTrack';
import { Icon } from '@/ui/icon/Icon';

interface StepArrowProps {
  readonly controls: TrackControls;
  readonly delta: -1 | 1;
  readonly className: string;
}

export const StepArrow = ({ controls, delta, className }: StepArrowProps) => {
  const { t } = useI18n();
  const back = delta < 0;
  return (
    <button
      type="button"
      className={className}
      aria-label={t(back ? 'projects.previous' : 'projects.next')}
      aria-disabled={!controls.canMove(delta)}
      onClick={() => {
        controls.move(delta);
      }}
    >
      <Icon name={back ? 'seta-esquerda' : 'seta-direita'} />
    </button>
  );
};
