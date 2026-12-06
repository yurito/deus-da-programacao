import '@/styles/global.scss';

import { LazyMotion, domAnimation } from 'motion/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { whenIdle } from '@/app/idle';
import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { loadMessages } from '@/i18n/loadMessages';
import { localeFromPath } from '@/i18n/locale';
import { LayoutProvider } from '@/layout/LayoutProvider';
import { NavigationProvider } from '@/navigation/NavigationProvider';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';
import { preloadSections } from '@/sections/loaders';
import { SelectionProvider } from '@/selection/SelectionProvider';

const root = document.getElementById('root');
const locale = localeFromPath(window.location.pathname);
const messages = await loadMessages(locale);

if (root) {
  createRoot(root).render(
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <I18nProvider locale={locale} messages={messages}>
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
  whenIdle(() => {
    void preloadSections();
  });
}
