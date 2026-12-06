import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { DIRECTIONS, MAP, neighbor, type Direction } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { ARROW_ICONS } from '@/ui/chrome/arrows';
import styles from '@/ui/chrome/DPad.module.scss';
import { Icon } from '@/ui/icon/Icon';

const DPadButton = ({ direction }: { readonly direction: Direction }) => {
  const { t } = useI18n();
  const { state, step } = useNavigation();
  const target = neighbor(state.shown, direction);
  const side = t(`directions.${direction}`);
  const label =
    target ?
      t('navigation.goToward', { name: t(`sections.${target}`), direction: side })
    : t('navigation.noStep', { direction: side });
  return (
    <button
      type="button"
      className={['zt-icone-btn', styles[direction]].join(' ')}
      aria-label={label}
      title={label}
      aria-disabled={!target}
      onClick={() => {
        if (target) step(direction);
      }}
    >
      <Icon name={ARROW_ICONS[direction]} size="m" />
    </button>
  );
};

export const DPad = () => {
  const { t } = useI18n();
  const { band } = useLayout();
  const { shown } = useNavigation().state;
  const classes = [styles.pad, styles[band.id], `zt-cor--${MAP[shown].color}`];
  return (
    <div className={classes.join(' ')} role="group" aria-label={t('navigation.steps')}>
      {DIRECTIONS.map((direction) => (
        <DPadButton key={direction} direction={direction} />
      ))}
      <span className={styles.center} aria-hidden="true">
        <span className="zt-no zt-no--atual" />
      </span>
    </div>
  );
};
