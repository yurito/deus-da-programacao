import { stagger } from '@/ui/stagger';

import logoClara from '@/assets/brand/logo-clara.svg';
import logoGrafite from '@/assets/brand/logo-grafite.svg';
import { useI18n } from '@/i18n/I18nProvider';
import { usePreferences } from '@/preferences/PreferencesProvider';
import { ContactCategory } from '@/sections/contact/ContactCategory';
import styles from '@/sections/contact/ContactFull.module.scss';
import { RowButton } from '@/sections/contact/RowButton';
import { useReceiptRows } from '@/sections/contact/rows';
import { CONTACT, whatsappHref } from '@/ui/contact/constants';
import { CvButton } from '@/ui/contact/CvButton';
import { Icon } from '@/ui/icon/Icon';

const ROW_ORDER = 10;
const TOTAL_ORDER = 16;
const COLOPHON_ORDER = 6;

const Pitch = () => {
  const { t } = useI18n();
  return (
    <div className={styles.text}>
      <div className="zt-entra--acende">
        <ContactCategory />
      </div>
      <h1 className={['zt-entra--sobe', styles.title].join(' ')} id="h-contato" tabIndex={-1}>
        {t('contact.titleFirst')}
        <br />
        {t('contact.titleSecond')}
      </h1>
      <p className={['zt-corpo-g zt-entra--sobe', styles.lede].join(' ')}>{t('contact.lede')}</p>
      <div className={['zt-entra--sobe', styles.actions].join(' ')}>
        <a className="zt-btn" href={`mailto:${CONTACT.email}`}>
          <span className="zt-btn__no" />
          {t('contact.email')}
        </a>
        <a
          className="zt-btn zt-btn--secundario"
          href={whatsappHref(t('contact.whatsappMessage'))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size="g" />
          {t('contact.whatsapp')}
        </a>
        <CvButton className="zt-btn--secundario" />
      </div>
    </div>
  );
};

const Receipt = () => {
  const { t } = useI18n();
  const rows = useReceiptRows(true);
  return (
    <div className={styles.receipt} role="group" aria-label={t('contact.receipt')}>
      <div className={styles.paper}>
        <p className={['zt-overline', styles.overline].join(' ')}>{t('contact.receipt')}</p>
        <p className={['zt-legenda', styles.role].join(' ')}>{t('contact.role')}</p>
        {rows.map((row, position) => (
          <div
            key={row.id}
            className={['zt-entra--acende', styles.row].join(' ')}
            style={stagger(ROW_ORDER + position)}
          >
            <span className={styles.key}>{row.label}</span>
            <span className={styles.value}>{row.value}</span>
            <RowButton row={row} className={styles.action} />
          </div>
        ))}
        <div className={['zt-entra--acende', styles.total].join(' ')} style={stagger(TOTAL_ORDER)}>
          <span>{t('contact.total')}</span>
          <span className="zt-no zt-no--g zt-no--atual" />
        </div>
      </div>
    </div>
  );
};

export const ContactFull = () => {
  const { t } = useI18n();
  const { theme } = usePreferences();
  return (
    <>
      <Pitch />
      <div className={styles.printer} aria-hidden="true" />
      <Receipt />
      <p
        className={['zt-entra--acende', styles.colophon].join(' ')}
        style={stagger(COLOPHON_ORDER)}
      >
        <img src={theme === 'noite' ? logoClara : logoGrafite} alt={t('contact.brand')} />
        <span className="zt-legenda">{t('contact.colophon')}</span>
      </p>
    </>
  );
};
