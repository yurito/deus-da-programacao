import { createContext, use, type ReactNode } from 'react';

import { BANDS } from '@/layout/constants';
import { useViewport, type Layout } from '@/layout/useViewport';

const LayoutContext = createContext<Layout>({ band: BANDS[0], scale: 1, compact: false });

export const LayoutProvider = ({ children }: { readonly children: ReactNode }) => (
  <LayoutContext value={useViewport()}>{children}</LayoutContext>
);

export const useLayout = () => use(LayoutContext);
