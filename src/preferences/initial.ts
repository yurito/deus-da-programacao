import { CALM_ON, REDUCED_MOTION_QUERY, STORAGE_KEYS, THEMES } from '@/preferences/constants';
import { readPreference } from '@/preferences/storage';

export type Theme = (typeof THEMES)[number];

const isTheme = (value: string | null): value is Theme => THEMES.some((theme) => theme === value);

export const initialTheme = (): Theme => {
  const stored = readPreference(STORAGE_KEYS.theme);
  return isTheme(stored) ? stored : 'claro';
};

const systemPrefersCalm = () =>
  typeof window.matchMedia === 'function' && window.matchMedia(REDUCED_MOTION_QUERY).matches;

export const initialCalm = () => {
  const stored = readPreference(STORAGE_KEYS.calm);
  return stored === null ? systemPrefersCalm() : stored === CALM_ON;
};
