import { en } from '@/i18n/en';
import type { Messages } from '@/i18n/messages';
import { ptBR } from '@/i18n/pt-BR';

export const MESSAGES = { 'pt-BR': ptBR, en } as const satisfies Record<string, Messages>;

export type Locale = keyof typeof MESSAGES;

export const LOCALES = Object.keys(MESSAGES) as readonly Locale[];

const EN_PREFIX = '/en/';

export const localeFromPath = (pathname: string): Locale =>
  `${pathname}/`.startsWith(EN_PREFIX) ? 'en' : 'pt-BR';

export const pathForLocale = (locale: Locale) => (locale === 'en' ? EN_PREFIX : '/');
