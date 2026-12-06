import { useI18n } from '@/i18n/I18nProvider';
import { MAP, SECTIONS, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { MINI_MAP } from '@/ui/chrome/constants';
import { MAP_EDGES, type MapEdge } from '@/ui/chrome/mapEdges';
import styles from '@/ui/chrome/MiniMap.module.scss';

const center = (id: SectionId) => {
  const [x, y] = MAP[id].pos;
  return { left: MINI_MAP.originX + x * MINI_MAP.cell, top: MINI_MAP.originY + y * MINI_MAP.cell };
};

const lineStyle = ({ from, horizontal }: MapEdge) => {
  const { left, top } = center(from);
  return horizontal ?
      { left, top: top - MINI_MAP.lineOffset, width: MINI_MAP.cell, height: MINI_MAP.line }
    : { left: left - MINI_MAP.lineOffset, top, width: MINI_MAP.line, height: MINI_MAP.cell };
};

export const MiniMap = () => {
  const { t } = useI18n();
  const { state, go } = useNavigation();
  return (
    <nav className={styles.map} aria-label={t('navigation.mapLabel')}>
      <span className={styles.label}>{t('navigation.map')}</span>
      {MAP_EDGES.map((edge) => (
        <i key={`${edge.from}-${edge.to}`} className={styles.line} style={lineStyle(edge)} />
      ))}
      {SECTIONS.map((id) => (
        <button
          key={id}
          type="button"
          className={[styles.cell, id === state.shown ? styles.here : ''].join(' ')}
          style={center(id)}
          aria-label={t('navigation.goTo', { name: t(`sections.${id}`) })}
          aria-current={id === state.shown ? 'location' : undefined}
          onClick={() => {
            go(id);
          }}
        >
          <i />
        </button>
      ))}
    </nav>
  );
};
