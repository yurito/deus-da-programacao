import { useI18n } from '@/i18n/I18nProvider';
import { usePreferences } from '@/preferences/PreferencesProvider';

interface CalmToggleProps {
  readonly compact?: boolean;
}

export const CalmToggle = ({ compact = false }: CalmToggleProps) => {
  const { t } = useI18n();
  const { calm, toggleCalm } = usePreferences();
  const label = t('preferences.calm');
  return (
    <button
      type="button"
      className={compact ? 'zt-pref zt-pref--icone' : 'zt-pref'}
      aria-pressed={calm}
      aria-label={compact ? label : undefined}
      title={compact ? label : undefined}
      onClick={toggleCalm}
    >
      <span className="zt-chave" />
      {compact ? null : label}
    </button>
  );
};
