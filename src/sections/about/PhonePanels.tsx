import logoClara from '@/assets/brand/logo-clara.svg';
import { useI18n } from '@/i18n/I18nProvider';
import { CERTIFICATIONS } from '@/sections/about/data';
import styles from '@/sections/about/PhonePanels.module.scss';
import { PILLAR_SYMBOL } from '@/sections/home/orbit';
import { MaskSymbol } from '@/ui/symbol/MaskSymbol';

export const PhoneCertifications = () => (
  <ul className={['zt-lista zt-entra--sobe', styles.certs].join(' ')}>
    {CERTIFICATIONS.map((item) => (
      <li key={item.provider}>{item.name}</li>
    ))}
  </ul>
);

export const PhoneAi = () => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--sobe', styles.stack].join(' ')}>
      <p className={['zt-corpo', styles.ai].join(' ')}>{t('about.phone.aiBody')}</p>
      <span className={['zt-pilar', styles.pillar].join(' ')}>
        <span className="zt-pilar__simbolo">
          <MaskSymbol src={PILLAR_SYMBOL} className={styles.symbol} />
        </span>
        {t('about.phone.aiPillar')}
      </span>
    </div>
  );
};

export const PhoneSeal = () => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--sobe', styles.stack, styles.seal].join(' ')}>
      <p className={['zt-corpo', styles.text].join(' ')}>{t('about.phone.seal')}</p>
      <img
        className={styles.logo}
        src={logoClara}
        alt={t('about.phone.sealLogo')}
        draggable={false}
      />
      <p className={['zt-overline', styles.signature].join(' ')}>{t('home.signature')}</p>
    </div>
  );
};
