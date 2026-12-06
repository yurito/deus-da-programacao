import { useId, useRef, useState, type KeyboardEvent } from 'react';

type TabState = readonly [number, (index: number) => void];

import { TAB_KEYS } from '@/ui/tabs/constants';

export const useTabs = (count: number, state?: TabState) => {
  const prefix = useId();
  const own = useState(0);
  const [index, setIndex] = state ?? own;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = TAB_KEYS[event.key];
    if (step === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    const next = (index + step + count) % count;
    setIndex(next);
    buttons.current[next]?.focus();
  };

  const tab = (position: number) =>
    ({
      id: `${prefix}tab${String(position)}`,
      role: 'tab',
      type: 'button',
      'aria-selected': position === index,
      'aria-controls': `${prefix}panel`,
      tabIndex: position === index ? 0 : -1,
      onKeyDown,
      onClick: () => {
        setIndex(position);
      },
      ref: (button: HTMLButtonElement | null) => {
        buttons.current[position] = button;
      },
    }) as const;

  const panel = {
    id: `${prefix}panel`,
    role: 'tabpanel',
    'aria-labelledby': `${prefix}tab${String(index)}`,
  } as const;

  return { index, tab, panel };
};
