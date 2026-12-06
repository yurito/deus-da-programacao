import { useI18n } from '@/i18n/I18nProvider';
import type { SectionId } from '@/navigation/map';
import { ARROW_ICONS } from '@/ui/chrome/arrows';
import styles from '@/ui/chrome/MobileEdgeTabs.module.scss';
import { useNeighborLinks } from '@/ui/chrome/useNeighborLinks';
import { Icon } from '@/ui/icon/Icon';

const SIDES = ['esquerda', 'direita'] as const;

interface MobileEdgeTabsProps {
  readonly id: SectionId;
  readonly className?: string;
}

export const MobileEdgeTabs = ({ id, className }: MobileEdgeTabsProps) => {
  const { t } = useI18n();
  return useNeighborLinks(id, SIDES).map((link) => (
    <button
      key={link.direction}
      type="button"
      className={[styles.tab, styles[link.direction], className].filter(Boolean).join(' ')}
      aria-label={t('navigation.goSide', {
        name: link.name,
        direction: t(`directions.${link.direction}`),
      })}
      onClick={link.open}
    >
      <span className={[styles.ribbon, `zt-cor--${link.color}`].join(' ')}>
        <Icon name={ARROW_ICONS[link.direction]} />
        <span>{link.name}</span>
      </span>
    </button>
  ));
};
