import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { TIMING } from '@/navigation/constants';
import { hashFor, sectionFromHash } from '@/navigation/hash';
import { MAP, directionBetween, neighbor, type Direction, type SectionId } from '@/navigation/map';
import { initialState, nextPhase, type GoOptions, type NavigationState } from '@/navigation/state';
import { useTimers } from '@/navigation/useTimers';

const transitionState = (
  state: NavigationState,
  target: SectionId,
  options: GoOptions,
): NavigationState => {
  const direction = options.direction ?? directionBetween(state.section, target);
  return {
    ...state,
    section: target,
    direction,
    curtain: { direction, color: MAP[target].color, phase: nextPhase(state.curtain) },
    focusRequest: options.focus ? state.focusRequest + 1 : state.focusRequest,
  };
};

export const useNavigator = (still: boolean) => {
  const [state, setState] = useState(() => initialState(sectionFromHash(window.location.hash)));
  const busy = useRef(false);
  const later = useTimers();

  const go = useCallback(
    (target: SectionId, options: GoOptions = {}) => {
      if (busy.current || target === state.section) return;
      busy.current = true;
      setState(transitionState(state, target, options));
      if (options.push ?? true) window.history.pushState(null, '', hashFor(target));
      later(still ? TIMING.stillSwapMs : TIMING.swapMs, () => {
        setState((current) => ({ ...current, shown: target }));
      });
      later(still ? TIMING.stillEndMs : TIMING.endMs, () => {
        busy.current = false;
      });
    },
    [state, still, later],
  );

  const step = useCallback(
    (direction: Direction, focus = false) => {
      if (busy.current) return;
      const target = neighbor(state.section, direction);
      if (target) {
        go(target, { direction, focus });
        return;
      }
      setState({ ...state, bounce: { direction, count: (state.bounce?.count ?? 0) + 1 } });
    },
    [state, go],
  );

  useEffect(() => {
    const onPop = () => {
      go(sectionFromHash(window.location.hash), { push: false });
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
    };
  }, [go]);

  const isBusy = useCallback(() => busy.current, []);

  return useMemo(() => ({ state, go, step, isBusy }), [state, go, step, isBusy]);
};
