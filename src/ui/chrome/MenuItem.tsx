import { useI18n } from '@/i18n/I18nProvider';
import { hashFor } from '@/navigation/hash';
import { MAP, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { Icon } from '@/ui/icon/Icon';

export const MenuItem = ({ id }: { readonly id: SectionId }) => {
  const { t } = useI18n();
  const { state, go } = useNavigation();
  return (
    <a
      className="zt-menu__item"
      href={hashFor(id)}
      aria-current={state.section === id ? 'page' : undefined}
      onClick={(event) => {
        event.preventDefault();
        go(id, { focus: true });
      }}
    >
      <Icon name={MAP[id].icon} />
      <span className="zt-menu__rotulo">{t(`sections.${id}`)}</span>
    </a>
  );
};
