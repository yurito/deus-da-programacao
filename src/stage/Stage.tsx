import { AnimatePresence, m } from 'motion/react';

import { useLayout } from '@/layout/LayoutProvider';
import { MAP, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { Section } from '@/sections/Section';
import styles from '@/stage/Stage.module.scss';
import { StageOffsetContext } from '@/stage/StageOffsetContext';
import type { StageOffset } from '@/stage/useStageOffset';
import { stageVariants, type StageCustom } from '@/stage/variants';
import { Burst } from '@/ui/burst/Burst';
import { useBurst } from '@/ui/burst/useBurst';

const burstVariant = (band: string, section: SectionId) => {
  if (band === 'full') return 'wide';
  if (band === 'phone' && section === 'inicio') return 'phone';
  return null;
};

const Screen = ({ id }: { readonly id: SectionId }) => {
  const { band } = useLayout();
  const { burst, onClick } = useBurst();
  const variant = burstVariant(band.id, id);
  return (
    <div className={styles.content} onClick={variant ? onClick : undefined}>
      <Section id={id} />
      {variant ?
        <Burst burst={burst} variant={variant} />
      : null}
    </div>
  );
};

export const Stage = ({ offset }: { readonly offset: StageOffset }) => {
  const { state, still } = useNavigation();
  const custom: StageCustom = { direction: state.direction, still };
  return (
    <StageOffsetContext value={offset}>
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
            <Screen id={state.section} />
          </m.section>
        </AnimatePresence>
      </m.div>
    </StageOffsetContext>
  );
};
