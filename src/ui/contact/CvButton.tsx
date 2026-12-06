import { useI18n } from '@/i18n/I18nProvider';
import { CV_FILES } from '@/ui/contact/constants';
import { useCvReceipt, type CvState } from '@/ui/contact/useCvReceipt';
import { Icon } from '@/ui/icon/Icon';

const KIT_STATE: Readonly<Record<CvState, string>> = {
  idle: 'ocioso',
  printing: 'imprimindo',
  ready: 'pronto',
};

export const CvButton = ({ className }: { readonly className?: string }) => {
  const { t, locale } = useI18n();
  const { state, print } = useCvReceipt();
  return (
    <a
      className={['zt-btn zt-recibo', className].filter(Boolean).join(' ')}
      href={CV_FILES[locale]}
      download
      data-estado={KIT_STATE[state]}
      aria-busy={state === 'printing'}
      aria-live="polite"
      onClick={print}
    >
      <Icon name="recibo" size="g" />
      <span>{t(`cv.${state}`)}</span>
    </a>
  );
};
