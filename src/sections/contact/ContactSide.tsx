import { stagger } from '@/ui/stagger';

import { useI18n } from '@/i18n/I18nProvider';
import type { SideBand } from '@/layout/sideType';
import { ContactCategory } from '@/sections/contact/ContactCategory';
import styles from '@/sections/contact/ContactSide.module.scss';
import { RowButton } from '@/sections/contact/RowButton';
import { useReceiptRows } from '@/sections/contact/rows';
import { CONTACT } from '@/ui/contact/constants';
import { CvButton } from '@/ui/contact/CvButton';
import { WhatsAppButton } from '@/ui/contact/WhatsAppButton';

const Pitch = () => {
  const { t } = useI18n();
  return (
    <div className={styles.text}>
      <div className={['zt-entra--acende', styles.category].join(' ')}>
        <ContactCategory className="zt-cor--ambar" />
        <span className="zt-rotulo">{t('contact.side.tag')}</span>
      </div>
      <h1
        className={['zt-titulo-1 zt-entra--sobe', styles.title].join(' ')}
        id="h-contato"
        tabIndex={-1}
      >
        {t('contact.side.title')}{' '}
        <span className="zt-cor-destaque-display">{t('contact.side.highlight')}</span>
      </h1>
      <p className={['zt-corpo zt-entra--sobe', styles.lede].join(' ')}>{t('contact.side.lede')}</p>
      <div className={['zt-entra--sobe', styles.actions].join(' ')}>
        <CvButton />
        <a className="zt-btn zt-btn--fantasma" href={`mailto:${CONTACT.email}`}>
          {t('contact.email')}
        </a>
        <WhatsAppButton className={styles.whatsapp} />
      </div>
    </div>
  );
};

const Receipt = () => {
  const { t } = useI18n();
  const rows = useReceiptRows(false);
  return (
    <div className={styles.receipt} role="group" aria-label={t('contact.receipt')}>
      <div className={styles.paper}>
        <p className={['zt-overline', styles.overline].join(' ')}>{t('contact.side.receipt')}</p>
        <p className={styles.name}>{t('contact.side.name')}</p>
        {rows.map((row, position) => (
          <div key={row.id} className={styles.row} style={stagger(position)}>
            <span className={styles.key}>{row.label}</span>
            <span className={styles.value}>{row.value}</span>
            {row.action === 'none' ?
              <span
                className={['zt-no zt-no--passado', styles.node].join(' ')}
                aria-hidden="true"
              />
            : <RowButton row={row} className={['zt-icone-btn', styles.action].join(' ')} />}
          </div>
        ))}
        <div className={styles.paid}>
          <span className={['zt-no zt-no--atual', styles.paidNode].join(' ')} />
          <span className="zt-rotulo">{t('contact.side.paid')}</span>
        </div>
      </div>
    </div>
  );
};

export const ContactSide = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  return (
    <div className={[styles.stage, styles[band]].join(' ')}>
      <Pitch />
      <Receipt />
      <p className={styles.colophon}>
        {t('contact.colophon')}
        <br />
        {t('home.signature')}
      </p>
    </div>
  );
};
