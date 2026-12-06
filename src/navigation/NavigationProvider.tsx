import { useReducedMotion } from 'motion/react';
import { createContext, use, useMemo, type ReactNode } from 'react';

import { useNavigator } from '@/navigation/useNavigator';

type Navigation = ReturnType<typeof useNavigator> & { readonly still: boolean };

const NavigationContext = createContext<Navigation | null>(null);

export const NavigationProvider = ({ children }: { readonly children: ReactNode }) => {
  const still = Boolean(useReducedMotion());
  const navigator = useNavigator(still);
  const value = useMemo(() => ({ ...navigator, still }), [navigator, still]);
  return <NavigationContext value={value}>{children}</NavigationContext>;
};

export const useNavigation = () => {
  const navigation = use(NavigationContext);
  if (!navigation) throw new Error('useNavigation needs a NavigationProvider.');
  return navigation;
};
