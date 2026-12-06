import { m } from 'motion/react';

import type { PeekState } from '@/gestures/peek';
import { useI18n } from '@/i18n/I18nProvider';
import { MAP } from '@/navigation/map';
import type { StageOffset } from '@/stage/useStageOffset';
import styles from '@/ui/chrome/Peek.module.scss';

interface PeekProps {
  readonly peek: PeekState | null;
  readonly offset: StageOffset;
}

export const Peek = ({ peek, offset }: PeekProps) => {
  const { t } = useI18n();
  if (!peek) return null;
  const classes = [styles.peek, styles[peek.direction], `zt-cor--${MAP[peek.target].color}`];
  return (
    <m.div className={classes.join(' ')} style={{ x: offset.x, y: offset.y }} aria-hidden="true">
      <div className={styles.content}>
        <span className="zt-categoria zt-categoria--contorno">{t(`sections.${peek.target}`)}</span>
        <p className="zt-rotulo">
          {t(peek.passed ? 'navigation.peekRelease' : 'navigation.peekMore')}
        </p>
      </div>
    </m.div>
  );
};
