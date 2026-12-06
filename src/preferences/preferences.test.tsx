import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { I18nProvider } from '@/i18n/I18nProvider';
import { ptBR } from '@/i18n/pt-BR';
import { STORAGE_KEYS } from '@/preferences/constants';
import { goTo } from '@/preferences/navigation';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';
import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeToggle } from '@/ui/preferences/ThemeToggle';

vi.mock('@/preferences/navigation', () => ({ goTo: vi.fn() }));

const renderControls = () =>
  render(
    <I18nProvider locale="pt-BR" messages={ptBR}>
      <PreferencesProvider>
        <ThemeToggle />
        <LanguageSwitch />
      </PreferencesProvider>
    </I18nProvider>,
  );

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('preferences', () => {
  it('switches to the night theme and remembers it', async () => {
    renderControls();
    await userEvent.click(screen.getByRole('button', { name: 'Tema noite' }));

    expect(document.documentElement.dataset.tema).toBe('noite');
    expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('noite');
    expect(screen.getByRole('button', { name: 'Tema noite' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
  });

  it('saves the language and moves to its page', async () => {
    renderControls();
    await userEvent.click(screen.getByRole('button', { name: 'English' }));

    expect(localStorage.getItem(STORAGE_KEYS.locale)).toBe('en');
    expect(goTo).toHaveBeenCalledWith('/en/');
  });
});
