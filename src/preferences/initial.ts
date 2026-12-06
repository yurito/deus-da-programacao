import { STORAGE_KEYS, THEMES } from '@/preferences/constants';
import { readPreference } from '@/preferences/storage';

export type Theme = (typeof THEMES)[number];

const isTheme = (value: string | null): value is Theme => THEMES.some((theme) => theme === value);

export const initialTheme = (): Theme => {
  const stored = readPreference(STORAGE_KEYS.theme);
  return isTheme(stored) ? stored : 'claro';
};
