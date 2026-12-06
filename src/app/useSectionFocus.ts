import { useEffect, useRef } from 'react';

import { TIMING } from '@/navigation/constants';
import { useNavigation } from '@/navigation/NavigationProvider';
import { useTimers } from '@/navigation/useTimers';

export const useSectionFocus = () => {
  const { state } = useNavigation();
  const handled = useRef(state.focusRequest);
  const later = useTimers();

  useEffect(() => {
    if (handled.current === state.focusRequest || state.shown !== state.section) return;
    handled.current = state.focusRequest;
    later(TIMING.focusDelayMs, () => {
      document.getElementById(`h-${state.shown}`)?.focus({ preventScroll: true });
    });
  }, [state.shown, state.section, state.focusRequest, later]);
};
