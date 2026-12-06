import { useId, useState, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { SECTIONS } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import styles from '@/ui/chrome/BottomBar.module.scss';
import { PHONE_MENU_STEP } from '@/ui/chrome/constants';
import { menuIndexStyle } from '@/ui/chrome/menuIndex';
import { MenuItem } from '@/ui/chrome/MenuItem';
import { SettingsSheet } from '@/ui/chrome/SettingsSheet';
import { Icon } from '@/ui/icon/Icon';

export const BottomBar = () => {
  const { t } = useI18n();
  const { section } = useNavigation().state;
  const [open, setOpen] = useState(false);
  const sheetId = useId();
  const style = {
    ...menuIndexStyle(section),
    '--zt-menu-passo': `${String(PHONE_MENU_STEP)}px`,
  } as CSSProperties;
  return (
    <>
      <SettingsSheet id={sheetId} open={open} />
      <div className={styles.frame}>
        <nav
          className="zt-menu zt-menu--h zt-menu--compacto zt-cor--clara"
          aria-label={t('navigation.menu')}
          style={style}
          onClickCapture={() => {
            setOpen(false);
          }}
        >
          <span className="zt-menu__indicador" aria-hidden="true" />
          {SECTIONS.map((id) => (
            <MenuItem key={id} id={id} />
          ))}
          <button
            type="button"
            className="zt-menu__item"
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => {
              setOpen(!open);
            }}
          >
            <Icon name="ajustes" />
            <span className="zt-menu__rotulo">{t('preferences.settings')}</span>
          </button>
        </nav>
      </div>
    </>
  );
};
