import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { MAP } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { DPad } from '@/ui/chrome/DPad';
import { Logo } from '@/ui/chrome/Logo';
import { SectionMenu } from '@/ui/chrome/SectionMenu';
import styles from '@/ui/chrome/SideChrome.module.scss';
import { CalmToggle } from '@/ui/preferences/CalmToggle';
import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeToggle } from '@/ui/preferences/ThemeToggle';

export const SideChrome = () => {
  const { t } = useI18n();
  const { band } = useLayout();
  const { shown } = useNavigation().state;
  return (
    <div className={styles[band.id]}>
      <Logo />
      <SectionMenu />
      <DPad />
      <p className={[styles.hint, `zt-cor--${MAP[shown].color}`].join(' ')}>
        {t('navigation.hintShort')}
      </p>
      <div className={styles.preferences}>
        <CalmToggle compact />
        <ThemeToggle />
        <LanguageSwitch />
      </div>
    </div>
  );
};
