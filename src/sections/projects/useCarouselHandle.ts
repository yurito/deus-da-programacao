import { useLayoutEffect } from 'react';

import type { TrackControls } from '@/sections/projects/useTrack';
import { useSelection } from '@/selection/SelectionProvider';

export const useCarouselHandle = (controls: TrackControls) => {
  const { carouselRef } = useSelection();
  useLayoutEffect(() => {
    carouselRef.current = {
      canStep: controls.canMove,
      follow: controls.follow,
      release: (delta) => {
        if (delta) controls.move(delta);
        else controls.rest();
      },
    };
    return () => {
      carouselRef.current = null;
    };
  }, [carouselRef, controls]);
};
