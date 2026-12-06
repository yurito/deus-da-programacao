import '@/styles/global.scss';

import { LazyMotion, domAnimation } from 'motion/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { localeFromPath } from '@/i18n/locale';
import { LayoutProvider } from '@/layout/LayoutProvider';
import { NavigationProvider } from '@/navigation/NavigationProvider';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';
import { SelectionProvider } from '@/selection/SelectionProvider';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <I18nProvider locale={localeFromPath(window.location.pathname)}>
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
      </LazyMotion>
    </StrictMode>,
  );
}
