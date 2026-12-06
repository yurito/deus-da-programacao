import { m, useTransform } from 'motion/react';

import simbolo from '@/assets/brand/simbolo-claro.svg';
import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { useNavigation } from '@/navigation/NavigationProvider';
import { HALO_SIZES, PHONE_DRAG_PARALLAX } from '@/sections/home/constants';
import { Halo } from '@/sections/home/Halo';
import styles from '@/sections/home/HomePhone.module.scss';
import { useStageMotion } from '@/stage/StageOffsetContext';
import { DownButton } from '@/ui/chrome/DownButton';
import { MobileEdgeTabs } from '@/ui/chrome/MobileEdgeTabs';
import { PhoneMap } from '@/ui/chrome/PhoneMap';
import { CvButton } from '@/ui/contact/CvButton';
import { SocialLinks } from '@/ui/contact/SocialLinks';
import { Glitch } from '@/ui/Glitch';

const Top = () => {
  const { t } = useI18n();
  return (
    <>
      <div className={styles.strip} aria-hidden="true">
        <i className={styles.terminal} />
        <i className={styles.terminal} />
      </div>
      <header className={['zt-cor--esmeralda', styles.top].join(' ')}>
        <span className={styles.brand}>
          <img src={simbolo} alt="" draggable={false} />
          <span>{t('home.brand')}</span>
        </span>
        <PhoneMap current="inicio" />
      </header>
    </>
  );
};

const PhoneHalo = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  const { still } = useNavigation();
  const offset = useStageMotion();
  const x = useTransform(offset.x, (value) => value * PHONE_DRAG_PARALLAX.x);
  const y = useTransform(offset.y, (value) => value * PHONE_DRAG_PARALLAX.y);
  return (
    <m.div className={styles.halo} style={still ? undefined : { x, y }}>
      <Halo size={compact ? HALO_SIZES.compact : HALO_SIZES.phone} alt={t('home.bust')} />
    </m.div>
  );
};

const Text = () => {
  const { t } = useI18n();
  return (
    <div className={styles.text}>
      <h1 className={styles.title} id="h-inicio" tabIndex={-1}>
        <span className={['zt-entra--sobe', styles.small].join(' ')}>{t('home.greeting')}</span>
        <span className={['zt-entra--sobe', styles.name].join(' ')}>
          <Glitch text={t('home.name')} />
        </span>
        <span className={['zt-entra--sobe', styles.small].join(' ')}>{t('home.aka')}</span>
        <span className={['zt-entra--sobe', styles.nickname].join(' ')}>
          <span className="zt-marca-texto">{t('home.nickname')}</span>
        </span>
      </h1>
      <p className={['zt-corpo zt-entra--sobe', styles.sub].join(' ')}>{t('home.tagline')}</p>
      <div className={['zt-entra--acende', styles.actions].join(' ')}>
        <CvButton />
        <SocialLinks className={styles.social} />
      </div>
    </div>
  );
};

export const HomePhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  return (
    <div className={[styles.home, compact ? styles.compact : ''].join(' ')}>
      <Top />
      <PhoneHalo />
      <div className={styles.glitch} aria-hidden="true">
        <div className="zt-glitch-faixas" />
      </div>
      <p className={['zt-entra--acende', styles.ribbon].join(' ')}>
        {t('home.roleFirst')}
        <br />
        {t('home.roleSecond')}
      </p>
      <MobileEdgeTabs id="inicio" className={styles.edge} />
      <Text />
      {compact ? null : <DownButton id="inicio" />}
    </div>
  );
};
