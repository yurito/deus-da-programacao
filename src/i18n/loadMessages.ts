import type { Locale } from '@/i18n/locale';
import type { Messages } from '@/i18n/messages';
import { ptBR } from '@/i18n/pt-BR';

export const loadMessages = async (locale: Locale): Promise<Messages> =>
  locale === 'en' ? (await import('@/i18n/en')).en : ptBR;
