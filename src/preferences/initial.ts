import { DARK_QUERY, STORAGE_KEYS, THEMES } from '@/preferences/constants';
import { readPreference } from '@/preferences/storage';

export type Theme = (typeof THEMES)[number];

const isTheme = (value: string | null): value is Theme => THEMES.some((theme) => theme === value);

const darkQuery = () =>
  typeof window.matchMedia === 'function' ? window.matchMedia(DARK_QUERY) : undefined;

export const systemTheme = (): Theme => (darkQuery()?.matches ? 'noite' : 'claro');

export const savedTheme = () => {
  const stored = readPreference(STORAGE_KEYS.theme);
  return isTheme(stored) ? stored : null;
};

export const initialTheme = (): Theme => savedTheme() ?? systemTheme();

export const watchSystemTheme = (onChange: (theme: Theme) => void) => {
  const query = darkQuery();
  if (!query) return () => undefined;
  const listener = () => {
    onChange(systemTheme());
  };
  query.addEventListener('change', listener);
  return () => {
    query.removeEventListener('change', listener);
  };
};
