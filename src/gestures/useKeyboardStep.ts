import { useCallback, type KeyboardEvent } from 'react';

import type { Direction } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';

const KEYS: Partial<Record<string, Direction>> = {
  ArrowRight: 'direita',
  ArrowLeft: 'esquerda',
  ArrowDown: 'baixo',
  ArrowUp: 'cima',
  PageDown: 'baixo',
  PageUp: 'cima',
};

export const useKeyboardStep = () => {
  const { go, step } = useNavigation();

  return useCallback(
    (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Home') {
        event.preventDefault();
        go('inicio', { focus: true });
        return;
      }
      const direction = KEYS[event.key];
      if (!direction) return;
      event.preventDefault();
      step(direction, true);
    },
    [go, step],
  );
};
