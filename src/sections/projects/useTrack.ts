import { animate, useMotionValue } from 'motion/react';
import { useCallback, useLayoutEffect } from 'react';

import { STAGE_MOTION } from '@/navigation/constants';
import { useNavigation } from '@/navigation/NavigationProvider';
import { MS_PER_SECOND, type Track } from '@/sections/projects/constants';
import { PROJECT_IDS } from '@/sections/projects/data';
import { useSelection } from '@/selection/SelectionProvider';

const COUNT = PROJECT_IDS.length;

const nextIndex = (index: number, delta: number, wrap: boolean) =>
  wrap ? (index + delta + COUNT) % COUNT : Math.max(0, Math.min(COUNT - 1, index + delta));

export const stepsFor = (shift: number, track: Track) => {
  const size = Math.abs(shift);
  if (size < track.threshold) return 0;
  return -Math.sign(shift) * Math.max(1, Math.round(size / track.dragStep));
};

export const useTrack = (track: Track) => {
  const { still } = useNavigation();
  const { project, showProject } = useSelection();
  const x = useMotionValue(-project * track.step);

  const rest = useCallback(() => {
    const target = -project * track.step;
    const ms = still ? track.stillMs : track.durationMs;
    if (ms === 0) {
      x.jump(target);
      return;
    }
    void animate(x, target, { duration: ms / MS_PER_SECOND, ease: STAGE_MOTION.spring });
  }, [project, track, still, x]);

  useLayoutEffect(rest, [rest]);

  const follow = useCallback(
    (shift: number) => {
      x.jump(-project * track.step + shift);
    },
    [project, track, x],
  );

  const move = useCallback(
    (delta: number) => {
      const next = nextIndex(project, delta, track.wrap);
      if (next === project) rest();
      else showProject(next);
    },
    [project, track, rest, showProject],
  );

  const canMove = (delta: number) => nextIndex(project, delta, track.wrap) !== project;

  return { x, index: project, count: COUNT, follow, rest, move, canMove, select: showProject };
};

export type TrackControls = ReturnType<typeof useTrack>;
