import { useI18n } from '@/i18n/I18nProvider';
import { MAP } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import styles from '@/ui/chrome/Hud.module.scss';
import { MiniMap } from '@/ui/chrome/MiniMap';

export const Hud = () => {
  const { t } = useI18n();
  const { shown } = useNavigation().state;
  return (
    <div className={[styles.hud, `zt-cor--${MAP[shown].color}`].join(' ')}>
      <MiniMap />
      <p className={styles.hint}>{t('navigation.hintPointer')}</p>
    </div>
  );
};
