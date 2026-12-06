import '@/styles/global.scss';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Portfolio } from '@/app/Portfolio';
import { I18nProvider } from '@/i18n/I18nProvider';
import { localeFromPath } from '@/i18n/locale';
import { PreferencesProvider } from '@/preferences/PreferencesProvider';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <I18nProvider locale={localeFromPath(window.location.pathname)}>
        <PreferencesProvider>
          <Portfolio />
        </PreferencesProvider>
      </I18nProvider>
    </StrictMode>,
  );
}
