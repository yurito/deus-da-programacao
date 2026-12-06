import { useReducedMotion } from 'motion/react';
import { createContext, use, useMemo, type ReactNode } from 'react';

import { useNavigator } from '@/navigation/useNavigator';
import { usePreferences } from '@/preferences/PreferencesProvider';

type Navigation = ReturnType<typeof useNavigator> & { readonly calm: boolean };

const NavigationContext = createContext<Navigation | null>(null);

export const NavigationProvider = ({ children }: { readonly children: ReactNode }) => {
  const { calm: calmChoice } = usePreferences();
  const reducedMotion = useReducedMotion();
  const calm = calmChoice || Boolean(reducedMotion);
  const navigator = useNavigator(calm);
  const value = useMemo(() => ({ ...navigator, calm }), [navigator, calm]);
  return <NavigationContext value={value}>{children}</NavigationContext>;
};

export const useNavigation = () => {
  const navigation = use(NavigationContext);
  if (!navigation) throw new Error('useNavigation needs a NavigationProvider.');
  return navigation;
};
