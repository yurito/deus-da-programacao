import { IDLE_FALLBACK_MS } from '@/app/constants';

export const whenIdle = (task: () => void) => {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(task);
    return;
  }
  window.setTimeout(task, IDLE_FALLBACK_MS);
};
