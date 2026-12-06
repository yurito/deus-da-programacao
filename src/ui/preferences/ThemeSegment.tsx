import { useI18n } from '@/i18n/I18nProvider';
import type { Theme } from '@/preferences/initial';
import { usePreferences } from '@/preferences/PreferencesProvider';
import type { IconName } from '@/ui/icon/glyphs';
import { Icon } from '@/ui/icon/Icon';

const OPTIONS = [
  { theme: 'claro', icon: 'sol', label: 'preferences.light' },
  { theme: 'noite', icon: 'lua', label: 'preferences.night' },
] as const satisfies readonly {
  readonly theme: Theme;
  readonly icon: IconName;
  readonly label: string;
}[];

export const ThemeSegment = () => {
  const { t } = useI18n();
  const { theme, toggleTheme } = usePreferences();
  return (
    <div className="zt-segmento" role="group" aria-label={t('preferences.theme')}>
      {OPTIONS.map((option) => (
        <button
          key={option.theme}
          type="button"
          className="zt-idioma__op"
          aria-pressed={option.theme === theme}
          aria-label={t(option.label)}
          onClick={() => {
            if (option.theme !== theme) toggleTheme();
          }}
        >
          <Icon name={option.icon} />
        </button>
      ))}
    </div>
  );
};
