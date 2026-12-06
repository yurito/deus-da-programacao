import { useI18n } from '@/i18n/I18nProvider';
import { usePreferences } from '@/preferences/PreferencesProvider';
import { Icon } from '@/ui/icon/Icon';

export const ThemeToggle = () => {
  const { t } = useI18n();
  const { theme, toggleTheme } = usePreferences();
  return (
    <button
      type="button"
      className="zt-pref zt-pref--icone zt-tema"
      aria-pressed={theme === 'noite'}
      aria-label={t('preferences.night')}
      onClick={toggleTheme}
    >
      <Icon name="sol" className="zt-tema__sol" />
      <Icon name="lua" className="zt-tema__lua" />
    </button>
  );
};
