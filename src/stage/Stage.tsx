import { AnimatePresence, m } from 'motion/react';

import { MAP } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { SectionPlaceholder } from '@/sections/SectionPlaceholder';
import styles from '@/stage/Stage.module.scss';
import type { StageOffset } from '@/stage/useStageOffset';
import { stageVariants, type StageCustom } from '@/stage/variants';

export const Stage = ({ offset }: { readonly offset: StageOffset }) => {
  const { state, calm } = useNavigation();
  const custom: StageCustom = { direction: state.direction, calm };
  return (
    <m.div className={styles.world} style={{ x: offset.x, y: offset.y }}>
      <AnimatePresence initial={false} mode="wait" custom={custom}>
        <m.section
          key={state.section}
          className={[styles.screen, `zt-cor--${MAP[state.section].color}`].join(' ')}
          aria-labelledby={`h-${state.section}`}
          custom={custom}
          variants={stageVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <SectionPlaceholder id={state.section} />
        </m.section>
      </AnimatePresence>
    </m.div>
  );
};
