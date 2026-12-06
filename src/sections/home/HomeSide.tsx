import { useI18n } from '@/i18n/I18nProvider';
import { HALO_SIZES } from '@/sections/home/constants';
import { Halo } from '@/sections/home/Halo';
import styles from '@/sections/home/HomeSide.module.scss';
import { useParallax } from '@/sections/home/useParallax';
import { CvButton } from '@/ui/contact/CvButton';
import { SocialLinks } from '@/ui/contact/SocialLinks';
import { Glitch } from '@/ui/Glitch';
import { Icon } from '@/ui/icon/Icon';

type SideBand = 'laptop' | 'tablet';

const TYPE: Readonly<Record<SideBand, { title: string; body: string }>> = {
  laptop: { title: 'zt-titulo-1', body: 'zt-corpo-g' },
  tablet: { title: 'zt-titulo-2', body: 'zt-corpo' },
};

const Hero = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  return (
    <div className={styles.hero}>
      <div className={['zt-entra--sobe', styles.category].join(' ')}>
        <span className="zt-categoria zt-categoria--contorno zt-cor--clara">
          <Icon name="concluido" />
          {t('sections.inicio')}
        </span>
        <span className="zt-rotulo zt-cor-suave">{t('home.here')}</span>
      </div>
      <p className={['zt-overline zt-cor-destaque zt-entra--sobe', styles.role].join(' ')}>
        {t('home.role')}
      </p>
      <h1
        className={[TYPE[band].title, 'zt-entra--sobe', styles.title].join(' ')}
        id="h-inicio"
        tabIndex={-1}
      >
        {t('home.greeting')} {t('home.name')} {t('home.aka')}{' '}
        <Glitch className="zt-cor-destaque" text={t('home.nickname')} />
      </h1>
      <p className={[TYPE[band].body, 'zt-entra--sobe', styles.sub].join(' ')}>
        {t('home.tagline')}
      </p>
      <div className={['zt-entra--sobe', styles.actions].join(' ')}>
        <CvButton />
        <SocialLinks />
      </div>
      <p className={['zt-entra--acende', styles.signature].join(' ')}>{t('home.signature')}</p>
    </div>
  );
};

export const HomeSide = ({ band }: { readonly band: SideBand }) => {
  const parallax = useParallax();
  return (
    <div className={[styles.home, styles[band]].join(' ')} onPointerMove={parallax}>
      <div className={styles.halo} aria-hidden="true">
        <Halo size={HALO_SIZES[band]} figureClassName={styles.figure} />
      </div>
      <div className={['zt-glitch-faixas', styles.glitch].join(' ')} aria-hidden="true" />
      <div className={styles.stage}>
        <Hero band={band} />
      </div>
    </div>
  );
};
