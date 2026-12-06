import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { pathForLocale, type Locale } from '@/i18n/locale';
import { STORAGE_KEYS } from '@/preferences/constants';
import { initialTheme, savedTheme, watchSystemTheme, type Theme } from '@/preferences/initial';
import { goTo } from '@/preferences/navigation';
import { writePreference } from '@/preferences/storage';

interface Preferences {
  readonly theme: Theme;
  readonly toggleTheme: () => void;
  readonly switchLocale: (locale: Locale) => void;
}

const PreferencesContext = createContext<Preferences | null>(null);

export const PreferencesProvider = ({ children }: { readonly children: ReactNode }) => {
  const { locale } = useI18n();
  const [theme, setTheme] = useState(initialTheme);

  useEffect(
    () =>
      watchSystemTheme((system) => {
        if (!savedTheme()) setTheme(system);
      }),
    [],
  );

  useLayoutEffect(() => {
    document.documentElement.dataset.tema = theme;
    document.documentElement.lang = locale;
  }, [theme, locale]);

  const value = useMemo<Preferences>(
    () => ({
      theme,
      toggleTheme: () => {
        const next = theme === 'noite' ? 'claro' : 'noite';
        writePreference(STORAGE_KEYS.theme, next);
        setTheme(next);
      },
      switchLocale: (next) => {
        writePreference(STORAGE_KEYS.locale, next);
        if (next !== locale) goTo(pathForLocale(next));
      },
    }),
    [theme, locale],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
};

export const usePreferences = () => {
  const preferences = use(PreferencesContext);
  if (!preferences) throw new Error('usePreferences needs a PreferencesProvider.');
  return preferences;
};
