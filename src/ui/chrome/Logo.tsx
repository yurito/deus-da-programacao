import logoClara from '@/assets/brand/logo-clara.svg';
import logoCores from '@/assets/brand/logo-cores.svg';
import logoGrafite from '@/assets/brand/logo-grafite.svg';
import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { hashFor } from '@/navigation/hash';
import { MAP, type SectionColor } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';
import { usePreferences } from '@/preferences/PreferencesProvider';
import styles from '@/ui/chrome/Logo.module.scss';

const LOGOS: Readonly<Record<SectionColor, string>> = {
  clara: logoCores,
  marsala: logoClara,
  esmeralda: logoClara,
  egeu: logoClara,
  dourado: logoGrafite,
  ambar: logoGrafite,
};

export const Logo = () => {
  const { t } = useI18n();
  const { band } = useLayout();
  const { theme } = usePreferences();
  const { state, go } = useNavigation();
  const src = theme === 'noite' ? logoClara : LOGOS[MAP[state.shown].color];
  return (
    <a
      className={[styles.link, styles[band.id]].join(' ')}
      href={hashFor('inicio')}
      aria-label={t('navigation.home')}
      onClick={(event) => {
        event.preventDefault();
        go('inicio', { focus: true });
      }}
    >
      <img src={src} alt="" />
    </a>
  );
};
