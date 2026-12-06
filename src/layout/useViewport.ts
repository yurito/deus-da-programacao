import { useSyncExternalStore } from 'react';

import { BANDS, MAX_SCALE, PHONE_COMPACT_HEIGHT, SERVER_VIEWPORT } from '@/layout/constants';

type Band = (typeof BANDS)[number];

export interface Layout {
  readonly band: Band;
  readonly scale: number;
  readonly compact: boolean;
}

const subscribe = (notify: () => void) => {
  window.addEventListener('resize', notify);
  return () => {
    window.removeEventListener('resize', notify);
  };
};

const snapshot = () => `${String(window.innerWidth)}x${String(window.innerHeight)}`;

const serverSnapshot = () => SERVER_VIEWPORT;

const bandFor = (width: number) => BANDS.find((band) => width >= band.minWidth) ?? BANDS[0];

const layoutFor = (width: number, height: number): Layout => {
  const band = bandFor(width);
  const fit = Math.min(width / band.width, height / band.height, MAX_SCALE);
  return {
    band,
    scale: band.id === 'phone' ? 1 : fit,
    compact: band.id === 'phone' && height < PHONE_COMPACT_HEIGHT,
  };
};

export const useViewport = () => {
  const size = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [width = 0, height = 0] = size.split('x').map(Number);
  return layoutFor(width, height);
};
