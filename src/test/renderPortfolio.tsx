import { act, cleanup, render } from '@testing-library/react';
import { LazyMotion, domAnimation } from 'motion/react';
import { afterEach, beforeAll, beforeEach } from 'vitest';

import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { ptBR } from '@/i18n/pt-BR';
import { LayoutProvider } from '@/layout/LayoutProvider';
import { TIMING } from '@/navigation/constants';
import { NavigationProvider } from '@/navigation/NavigationProvider';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';
import { preloadSections } from '@/sections/loaders';
import { SelectionProvider } from '@/selection/SelectionProvider';

export const renderPortfolio = () =>
  render(
    <LazyMotion features={domAnimation} strict>
      <I18nProvider locale="pt-BR" messages={ptBR}>
        <PreferencesProvider>
          <LayoutProvider>
            <NavigationProvider>
              <SelectionProvider>
                <Portfolio />
              </SelectionProvider>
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

export const settle = () => wait(TIMING.stillEndMs);

const stillMedia = (query: string): MediaQueryList => {
  const list = new EventTarget();
  return Object.assign(list, {
    matches: query.includes('reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
  });
};

export const setupStillPortfolio = () => {
  beforeAll(async () => {
    await preloadSections();
  });

  beforeEach(() => {
    window.matchMedia = stillMedia;
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });
};
