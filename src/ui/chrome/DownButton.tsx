import { useI18n } from '@/i18n/I18nProvider';
import { neighbor, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import styles from '@/ui/chrome/DownButton.module.scss';
import { Icon } from '@/ui/icon/Icon';

export const DownButton = ({ id }: { readonly id: SectionId }) => {
  const { t } = useI18n();
  const { go } = useNavigation();
  const target = neighbor(id, 'baixo');
  if (!target) return null;
  const name = t(`sections.${target}`);
  return (
    <button
      type="button"
      className={styles.down}
      aria-label={t('navigation.goDown', { name })}
      onClick={() => {
        go(target, { direction: 'baixo', focus: true });
      }}
    >
      {name}
      <Icon name="seta-baixo" />
    </button>
  );
};
