import { useI18n } from '@/i18n/I18nProvider';
import { DIRECTIONS, type SectionId } from '@/navigation/map';
import { ARROW_ICONS } from '@/ui/chrome/arrows';
import styles from '@/ui/chrome/EdgeTabs.module.scss';
import { useNeighborLinks } from '@/ui/chrome/useNeighborLinks';
import { Icon } from '@/ui/icon/Icon';

export const EdgeTabs = ({ id }: { readonly id: SectionId }) => {
  const { t } = useI18n();
  return useNeighborLinks(id, DIRECTIONS).map((link) => (
    <button
      key={link.direction}
      type="button"
      className={[styles.tab, styles[link.direction], `zt-cor--${link.color}`].join(' ')}
      aria-label={t('navigation.goTo', { name: link.name })}
      onClick={link.open}
    >
      <Icon name={ARROW_ICONS[link.direction]} size="m" />
      <span className={styles.label}>{link.name}</span>
    </button>
  ));
};
