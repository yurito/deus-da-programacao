import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LazyMotion, domAnimation } from 'motion/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { LayoutProvider } from '@/layout/LayoutProvider';
import { TIMING } from '@/navigation/constants';
import { NavigationProvider } from '@/navigation/NavigationProvider';
import { CALM_ON, STORAGE_KEYS } from '@/preferences/constants';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';

const renderPortfolio = () =>
  render(
    <LazyMotion features={domAnimation} strict>
      <I18nProvider locale="pt-BR">
        <PreferencesProvider>
          <LayoutProvider>
            <NavigationProvider>
              <Portfolio />
            </NavigationProvider>
          </LayoutProvider>
        </PreferencesProvider>
      </I18nProvider>
    </LazyMotion>,
  );

const settle = () =>
  act(
    () =>
      new Promise((resolve) => {
        window.setTimeout(resolve, TIMING.calmEndMs);
      }),
  );

beforeEach(() => {
  localStorage.setItem(STORAGE_KEYS.calm, CALM_ON);
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState(null, '', '/');
});

describe('navigation', () => {
  it('steps with the arrow keys and moves focus to the new section', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    screen.getByRole('main').focus();

    await user.keyboard('{ArrowRight}');

    expect(window.location.hash).toBe('#/sobre');
    await waitFor(() => {
      expect(document.activeElement?.id).toBe('h-sobre');
    });
    expect(screen.getByText('Seção Sobre')).toBeDefined();
  });

  it('stays put at the edge of the map', async () => {
    const user = userEvent.setup();
    renderPortfolio();
    screen.getByRole('main').focus();

    await user.keyboard('{ArrowRight}');
    await settle();
    await user.keyboard('{ArrowRight}');

    expect(window.location.hash).toBe('#/sobre');
  });

  it('jumps to a section from the menu', async () => {
    const user = userEvent.setup();
    renderPortfolio();

    await user.click(screen.getByRole('link', { name: 'Contato' }));

    expect(window.location.hash).toBe('#/contato');
    expect(await screen.findByRole('heading', { name: 'Contato' })).toBeDefined();
  });
});
