import { useCallback, useEffect, useRef, type PointerEvent } from 'react';

import { PARALLAX_CENTER, PARALLAX_DIGITS } from '@/sections/home/constants';

export const useParallax = () => {
  const frame = useRef(0);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
    },
    [],
  );

  return useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - PARALLAX_CENTER;
    const y = (event.clientY - rect.top) / rect.height - PARALLAX_CENTER;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      target.style.setProperty('--mx', x.toFixed(PARALLAX_DIGITS));
      target.style.setProperty('--my', y.toFixed(PARALLAX_DIGITS));
    });
  }, []);
};
