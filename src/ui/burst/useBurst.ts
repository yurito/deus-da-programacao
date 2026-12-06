import { useState, type MouseEvent } from 'react';

import { INTERACTIVE } from '@/ui/burst/constants';

export interface BurstState {
  readonly x: number;
  readonly y: number;
  readonly phase: 'a' | 'b';
}

const nextPhase = (current: BurstState | null) => (current?.phase === 'a' ? 'b' : 'a');

export const useBurst = () => {
  const [burst, setBurst] = useState<BurstState | null>(null);

  const onClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest(INTERACTIVE)) return;
    const box = event.currentTarget;
    const rect = box.getBoundingClientRect();
    const factor = box.offsetWidth / rect.width;
    const x = (event.clientX - rect.left) * factor;
    const y = (event.clientY - rect.top) * factor;
    setBurst((current) => ({ x, y, phase: nextPhase(current) }));
  };

  return { burst, onClick };
};
