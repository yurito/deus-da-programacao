import { useI18n } from '@/i18n/I18nProvider';
import styles from '@/ui/chrome/SettingsSheet.module.scss';
import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeSegment } from '@/ui/preferences/ThemeSegment';

interface SettingsSheetProps {
  readonly id: string;
  readonly open: boolean;
}

export const SettingsSheet = ({ id, open }: SettingsSheetProps) => {
  const { t } = useI18n();
  return (
    <section
      id={id}
      className={['zt-cor--clara', styles.sheet, open ? '' : styles.closed].join(' ')}
      aria-label={t('preferences.settings')}
      inert={!open}
    >
      <p className={styles.title}>{t('preferences.settings')}</p>
      <div className={[styles.row, styles.group].join(' ')}>
        <span>{t('preferences.theme')}</span>
        <ThemeSegment />
      </div>
      <div className={[styles.row, styles.group].join(' ')}>
        <span>{t('preferences.language')}</span>
        <LanguageSwitch />
      </div>
    </section>
  );
};
