import { useI18n } from '@/i18n/I18nProvider';
import { MAP } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import styles from '@/ui/chrome/Hud.module.scss';
import { MiniMap } from '@/ui/chrome/MiniMap';
import { CalmToggle } from '@/ui/preferences/CalmToggle';
import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeToggle } from '@/ui/preferences/ThemeToggle';

export const Hud = () => {
  const { t } = useI18n();
  const { shown } = useNavigation().state;
  return (
    <div className={[styles.hud, `zt-cor--${MAP[shown].color}`].join(' ')}>
      <MiniMap />
      <div className={styles.row}>
        <CalmToggle compact />
        <ThemeToggle />
        <LanguageSwitch />
      </div>
      <p className={styles.hint}>{t('navigation.hintPointer')}</p>
    </div>
  );
};
