export const LOCALES = ['pt-BR', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

const EN_PREFIX = '/en/';

export const localeFromPath = (pathname: string): Locale =>
  `${pathname}/`.startsWith(EN_PREFIX) ? 'en' : 'pt-BR';

export const pathForLocale = (locale: Locale) => (locale === 'en' ? EN_PREFIX : '/');
