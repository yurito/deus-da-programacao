import { useCallback, useMemo, useRef, type MouseEvent } from 'react';

export const useClickGuard = () => {
  const dragged = useRef(false);

  const mark = useCallback(() => {
    dragged.current = true;
    window.setTimeout(() => {
      dragged.current = false;
    });
  }, []);

  const onClickCapture = useCallback((event: MouseEvent) => {
    if (!dragged.current) return;
    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  }, []);

  return useMemo(() => ({ mark, onClickCapture }), [mark, onClickCapture]);
};

export type ClickGuard = ReturnType<typeof useClickGuard>;
