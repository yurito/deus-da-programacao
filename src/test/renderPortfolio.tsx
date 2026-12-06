import { act, cleanup, render } from '@testing-library/react';
import { LazyMotion, domAnimation } from 'motion/react';
import { afterEach, beforeEach } from 'vitest';

import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { LayoutProvider } from '@/layout/LayoutProvider';
import { TIMING } from '@/navigation/constants';
import { NavigationProvider } from '@/navigation/NavigationProvider';
import { CALM_ON, STORAGE_KEYS } from '@/preferences/constants';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';

export const renderPortfolio = () =>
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

export const wait = (ms: number) =>
  act(
    () =>
      new Promise((resolve) => {
        window.setTimeout(resolve, ms);
      }),
  );

export const settle = () => wait(TIMING.calmEndMs);

export const setupCalmPortfolio = () => {
  beforeEach(() => {
    localStorage.setItem(STORAGE_KEYS.calm, CALM_ON);
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });
};
