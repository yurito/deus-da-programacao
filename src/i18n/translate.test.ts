import { describe, expect, it } from 'vitest';

import { en } from '@/i18n/en';
import { localeFromPath, pathForLocale } from '@/i18n/locale';
import type { Messages } from '@/i18n/messages';
import { ptBR } from '@/i18n/pt-BR';
import { translateWith } from '@/i18n/translate';

const sample = {
  ...ptBR,
  preferences: { ...ptBR.preferences, settings: 'Um item |||| %{count} itens' },
} satisfies Messages;

describe('translation', () => {
  it('reads dotted keys from each locale', () => {
    expect(translateWith(ptBR, 'preferences.settings')).toBe('Ajustes');
    expect(translateWith(en, 'preferences.settings')).toBe('Settings');
  });

  it('picks the plural form and fills variables', () => {
    expect(translateWith(sample, 'preferences.settings', { count: 1 })).toBe('Um item');
    expect(translateWith(sample, 'preferences.settings', { count: 3 })).toBe('3 itens');
  });

  it('maps paths to locales and back', () => {
    expect(localeFromPath('/en/')).toBe('en');
    expect(localeFromPath('/en')).toBe('en');
    expect(localeFromPath('/')).toBe('pt-BR');
    expect(localeFromPath('/entrada')).toBe('pt-BR');
    expect(pathForLocale('en')).toBe('/en/');
    expect(pathForLocale('pt-BR')).toBe('/');
  });
});
