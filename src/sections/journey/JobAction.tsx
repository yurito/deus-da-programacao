import { useI18n } from '@/i18n/I18nProvider';
import { useNavigation } from '@/navigation/NavigationProvider';
import type { JobAction as Action } from '@/sections/journey/data';
import { useSelection } from '@/selection/SelectionProvider';
import { Icon } from '@/ui/icon/Icon';

export const JobAction = ({ action }: { readonly action: Action }) => {
  const { t } = useI18n();
  const { go } = useNavigation();
  const { openCase } = useSelection();
  const toProjects = action.kind === 'projects';
  return (
    <button
      type="button"
      className="zt-btn zt-btn--p"
      onClick={() => {
        if (action.kind === 'projects') go('projetos', { focus: true });
        else openCase(action.index);
      }}
    >
      <Icon name={toProjects ? 'seta-esquerda' : 'seta-baixo'} />
      {t(toProjects ? 'journey.toProjects' : 'projects.readCase')}
    </button>
  );
};
