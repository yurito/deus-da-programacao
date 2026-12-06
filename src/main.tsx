import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Portfolio } from '@/app/Portfolio';

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <Portfolio />
    </StrictMode>,
  );
}
