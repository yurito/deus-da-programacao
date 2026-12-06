import { createContext, use, useMemo, type ReactNode } from 'react';

import type { Locale } from '@/i18n/locale';
import type { MessageKey, Messages } from '@/i18n/messages';
import { ptBR } from '@/i18n/pt-BR';
import { translateWith, type TranslateOptions } from '@/i18n/translate';

interface I18n {
  readonly locale: Locale;
  readonly t: (key: MessageKey, options?: TranslateOptions) => string;
}

const I18nContext = createContext<I18n>({
  locale: 'pt-BR',
  t: (key, options) => translateWith(ptBR, key, options),
});

interface I18nProviderProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly children: ReactNode;
}

export const I18nProvider = ({ locale, messages, children }: I18nProviderProps) => {
  const value = useMemo<I18n>(
    () => ({ locale, t: (key, options) => translateWith(messages, key, options) }),
    [locale, messages],
  );
  return <I18nContext value={value}>{children}</I18nContext>;
};

export const useI18n = () => use(I18nContext);
