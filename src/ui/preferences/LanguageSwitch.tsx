import { useI18n } from '@/i18n/I18nProvider';
import { LOCALES, type Locale } from '@/i18n/locale';
import { usePreferences } from '@/preferences/PreferencesProvider';

const LABELS = {
  'pt-BR': { name: 'languages.pt', short: 'languages.ptShort' },
  en: { name: 'languages.en', short: 'languages.enShort' },
} as const satisfies Record<Locale, object>;

export const LanguageSwitch = () => {
  const { t, locale } = useI18n();
  const { switchLocale } = usePreferences();
  return (
    <div className="zt-idioma" role="group" aria-label={t('preferences.language')}>
      {LOCALES.map((option) => (
        <button
          key={option}
          type="button"
          className="zt-idioma__op"
          lang={option}
          aria-pressed={option === locale}
          aria-label={t(LABELS[option].name)}
          onClick={() => {
            switchLocale(option);
          }}
        >
          {t(LABELS[option].short)}
        </button>
      ))}
    </div>
  );
};
