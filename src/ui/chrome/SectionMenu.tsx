import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { MAP, SECTIONS } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { MenuItem } from '@/ui/chrome/MenuItem';
import { menuIndexStyle } from '@/ui/chrome/menuIndex';
import styles from '@/ui/chrome/SectionMenu.module.scss';

export const SectionMenu = () => {
  const { t } = useI18n();
  const { band } = useLayout();
  const { section, shown } = useNavigation().state;
  const classes = [
    'zt-menu',
    band.id === 'tablet' ? 'zt-menu--compacto' : '',
    `zt-cor--${MAP[shown].color}`,
    styles.menu,
    styles[band.id],
  ];
  return (
    <nav
      className={classes.join(' ')}
      aria-label={t('navigation.menu')}
      style={menuIndexStyle(section)}
    >
      <span className="zt-menu__indicador" aria-hidden="true" />
      {SECTIONS.map((id) => (
        <MenuItem key={id} id={id} />
      ))}
    </nav>
  );
};
