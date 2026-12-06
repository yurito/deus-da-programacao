import { useI18n } from '@/i18n/I18nProvider';
import { HALO_SIZES } from '@/sections/home/constants';
import { Halo } from '@/sections/home/Halo';
import styles from '@/sections/home/HomeFull.module.scss';
import { useParallax } from '@/sections/home/useParallax';
import { CvButton } from '@/ui/contact/CvButton';
import { SocialLinks } from '@/ui/contact/SocialLinks';
import { Glitch } from '@/ui/Glitch';

const Title = () => {
  const { t } = useI18n();
  return (
    <h1 className={styles.title} id="h-inicio" tabIndex={-1}>
      <span className={styles.line}>
        <span className="zt-entra--sobe">{t('home.greeting')}</span>
      </span>
      <span className={styles.line}>
        <span className="zt-entra--sobe zt-cor-destaque">{t('home.name')}</span>
      </span>
      <span className={styles.line}>
        <span className="zt-entra--sobe">
          {t('home.aka')}{' '}
          <span className="zt-marca-texto">
            <Glitch text={t('home.nicknameStart')} />
          </span>
        </span>
      </span>
      <span className={styles.line}>
        <span className="zt-entra--sobe">
          <span className="zt-marca-texto">
            <Glitch text={t('home.nicknameEnd')} />
          </span>
          {t('home.period')}
        </span>
      </span>
    </h1>
  );
};

export const HomeFull = () => {
  const { t } = useI18n();
  const parallax = useParallax();
  return (
    <div className={styles.home} onPointerMove={parallax}>
      <div className={styles.halo} aria-hidden="true">
        <Halo size={HALO_SIZES.full} figureClassName="zt-entra--acende" />
      </div>
      <div className={styles.glitch} aria-hidden="true">
        <div className="zt-glitch-faixas" />
      </div>
      <div className={styles.text}>
        <p className={['zt-overline zt-entra--sobe', styles.role].join(' ')}>
          <span className="zt-no zt-no--atual" />
          {t('home.role')}
        </p>
        <Title />
        <p className={['zt-corpo-g zt-entra--sobe', styles.sub].join(' ')}>{t('home.tagline')}</p>
        <div className={['zt-entra--sobe', styles.actions].join(' ')}>
          <CvButton />
          <SocialLinks />
        </div>
      </div>
      <p className={styles.signature}>{t('home.signature')}</p>
    </div>
  );
};
