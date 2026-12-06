import { useI18n } from '@/i18n/I18nProvider';
import { MAP, SECTIONS, neighbor, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { PHONE_MAP } from '@/ui/chrome/constants';
import styles from '@/ui/chrome/MobileTopBar.module.scss';
import { Icon } from '@/ui/icon/Icon';

const nodeStyle = (id: SectionId) => {
  const [x, y] = MAP[id].pos;
  return { left: PHONE_MAP.originX + x * PHONE_MAP.step, top: y * PHONE_MAP.step };
};

const PhoneMap = ({ current }: { readonly current: SectionId }) => (
  <div className={styles.map} aria-hidden="true">
    {SECTIONS.map((id) => (
      <i
        key={id}
        className={[styles.node, id === current ? styles.on : ''].join(' ')}
        style={nodeStyle(id)}
      />
    ))}
  </div>
);

export const MobileTopBar = ({ id }: { readonly id: SectionId }) => {
  const { t } = useI18n();
  const { go } = useNavigation();
  const up = neighbor(id, 'cima');
  return (
    <header className={styles.bar}>
      <span className="zt-categoria zt-categoria--contorno">
        <Icon name={MAP[id].icon} />
        {t(`sections.${id}`)}
      </span>
      <div className={styles.end}>
        {up ?
          <button
            type="button"
            className="zt-btn zt-btn--icone zt-btn--p"
            aria-label={t('navigation.goUp', { name: t(`sections.${up}`) })}
            onClick={() => {
              go(up, { direction: 'cima', focus: true });
            }}
          >
            <Icon name="seta-cima" />
          </button>
        : null}
        <PhoneMap current={id} />
      </div>
    </header>
  );
};
