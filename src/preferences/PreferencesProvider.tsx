import { createContext, use, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { pathForLocale, type Locale } from '@/i18n/locale';
import { CALM_ON, STORAGE_KEYS } from '@/preferences/constants';
import { initialCalm, initialTheme, type Theme } from '@/preferences/initial';
import { goTo } from '@/preferences/navigation';
import { writePreference } from '@/preferences/storage';

interface Preferences {
  readonly theme: Theme;
  readonly calm: boolean;
  readonly toggleTheme: () => void;
  readonly toggleCalm: () => void;
  readonly switchLocale: (locale: Locale) => void;
}

const PreferencesContext = createContext<Preferences | null>(null);

const applyToDocument = (theme: Theme, calm: boolean, locale: Locale) => {
  const root = document.documentElement;
  root.dataset.tema = theme;
  root.lang = locale;
  if (calm) {
    root.dataset.movimento = CALM_ON;
  } else {
    delete root.dataset.movimento;
  }
};

export const PreferencesProvider = ({ children }: { readonly children: ReactNode }) => {
  const { locale } = useI18n();
  const [theme, setTheme] = useState(initialTheme);
  const [calm, setCalm] = useState(initialCalm);

  useLayoutEffect(() => {
    applyToDocument(theme, calm, locale);
  }, [theme, calm, locale]);

  const value = useMemo<Preferences>(
    () => ({
      theme,
      calm,
      toggleTheme: () => {
        const next = theme === 'noite' ? 'claro' : 'noite';
        writePreference(STORAGE_KEYS.theme, next);
        setTheme(next);
      },
      toggleCalm: () => {
        writePreference(STORAGE_KEYS.calm, calm ? 'normal' : CALM_ON);
        setCalm(!calm);
      },
      switchLocale: (next) => {
        writePreference(STORAGE_KEYS.locale, next);
        if (next !== locale) goTo(pathForLocale(next));
      },
    }),
    [theme, calm, locale],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
};

export const usePreferences = () => {
  const preferences = use(PreferencesContext);
  if (!preferences) throw new Error('usePreferences needs a PreferencesProvider.');
  return preferences;
};
