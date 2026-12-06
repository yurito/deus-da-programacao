import type { CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import styles from '@/sections/contact/ContactPhone.module.scss';
import { RowButton } from '@/sections/contact/RowButton';
import { useReceiptRows, type ReceiptRow } from '@/sections/contact/rows';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';
import { CvButton } from '@/ui/contact/CvButton';
import { WhatsAppButton } from '@/ui/contact/WhatsAppButton';
import { Icon } from '@/ui/icon/Icon';

const ACTIONS_ORDER = 10;

const RowText = ({ row }: { readonly row: ReceiptRow }) => (
  <>
    <span className={styles.label}>{row.label}</span>
    <span className={styles.value}>{row.value}</span>
  </>
);

const External = ({ row }: { readonly row: ReceiptRow }) => (
  <>
    <a className={styles.link} href={row.href} target="_blank" rel="noopener noreferrer">
      <RowText row={row} />
    </a>
    <span className={styles.action} aria-hidden="true">
      <Icon name={row.action === 'whatsapp' ? 'whatsapp' : 'link-externo'} />
    </span>
  </>
);

const Email = ({ row }: { readonly row: ReceiptRow }) => (
  <>
    <a className={styles.link} href={row.href}>
      <RowText row={row} />
    </a>
    <RowButton row={row} className={styles.action} />
  </>
);

const Plain = ({ row }: { readonly row: ReceiptRow }) => (
  <div className={styles.link}>
    <RowText row={row} />
  </div>
);

const ROW_CONTENT = { copy: Email, whatsapp: External, external: External, none: Plain } as const;

const Row = ({ row }: { readonly row: ReceiptRow }) => {
  const Content = ROW_CONTENT[row.action];
  return (
    <div className={styles.row}>
      <Content row={row} />
    </div>
  );
};

const Paper = ({ compact }: { readonly compact: boolean }) => {
  const { t } = useI18n();
  const rows = useReceiptRows(false);
  return (
    <div className={styles.paper}>
      <div className={styles.head}>
        <p className="zt-overline">{t('contact.phone.receipt')}</p>
        <span className="zt-no zt-no--p" aria-hidden="true" />
      </div>
      <hr className="zt-divisor zt-divisor--micro" />
      {rows.map((row) => (
        <Row key={row.id} row={row} />
      ))}
      {compact ? null : (
        <>
          <hr className={['zt-divisor zt-divisor--micro', styles.rule].join(' ')} />
          <p className={['zt-legenda', styles.colophon].join(' ')}>{t('contact.colophon')}</p>
          <p className={styles.signature}>{t('home.signature')}</p>
        </>
      )}
    </div>
  );
};

export const ContactPhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  return (
    <div className={[styles.contact, compact ? styles.compact : ''].join(' ')}>
      <MobileTopBar id="contato" />
      <h1 className={['zt-entra--sobe', styles.title].join(' ')} id="h-contato" tabIndex={-1}>
        {t('contact.side.title')}{' '}
        <span className="zt-cor-destaque-display">{t('contact.side.highlight')}</span>
      </h1>
      <i className={styles.mouth} aria-hidden="true" />
      <div className={styles.slot}>
        <Paper compact={compact} />
      </div>
      <div
        className={['zt-entra--acende', styles.actions].join(' ')}
        style={{ '--zt-i': ACTIONS_ORDER } as CSSProperties}
      >
        <CvButton />
        <WhatsAppButton className={styles.whatsapp} />
      </div>
    </div>
  );
};
