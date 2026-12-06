import { useI18n } from '@/i18n/I18nProvider';
import { MAP, neighbor, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import styles from '@/ui/chrome/MobileTopBar.module.scss';
import { PhoneMap } from '@/ui/chrome/PhoneMap';
import { Icon } from '@/ui/icon/Icon';

interface MobileTopBarProps {
  readonly id: SectionId;
  readonly className?: string;
}

export const MobileTopBar = ({ id, className }: MobileTopBarProps) => {
  const { t } = useI18n();
  const { go } = useNavigation();
  const up = neighbor(id, 'cima');
  return (
    <header className={[styles.bar, className].filter(Boolean).join(' ')}>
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
