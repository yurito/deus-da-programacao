import { Chrome } from '@/app/Chrome';
import { Frame } from '@/app/Frame';
import styles from '@/app/Portfolio.module.scss';
import { useSectionFocus } from '@/app/useSectionFocus';
import { useStageGestures } from '@/gestures/useStageGestures';
import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { MAP } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { Stage } from '@/stage/Stage';
import { useStageOffset } from '@/stage/useStageOffset';
import { Curtain } from '@/ui/chrome/Curtain';

export const Portfolio = () => {
  const { t } = useI18n();
  const { band } = useLayout();
  const { state, still } = useNavigation();
  const offset = useStageOffset(state.bounce, still);
  const gestures = useStageGestures(offset);
  useSectionFocus();
  const classes = ['zt-raiz', band.topology, `zt-cor--${MAP[state.shown].color}`, styles.root];
  return (
    <main
      className={classes.join(' ')}
      tabIndex={0}
      aria-label={t('navigation.portfolio')}
      {...gestures.props}
    >
      <Frame>
        <Stage offset={offset} />
        <Chrome peek={gestures.peek} offset={offset} />
      </Frame>
      <Curtain />
      <p className={styles.live} aria-live="polite">
        {t('navigation.announce', { name: t(`sections.${state.shown}`) })}
      </p>
    </main>
  );
};
