import { useI18n } from '@/i18n/I18nProvider';
import { CONTACT } from '@/ui/contact/constants';
import { Icon } from '@/ui/icon/Icon';

export const WhatsAppButton = ({ className }: { readonly className?: string }) => {
  const { t } = useI18n();
  return (
    <a
      className={['zt-icone-btn', className].filter(Boolean).join(' ')}
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('contact.whatsapp')}
    >
      <Icon name="whatsapp" />
    </a>
  );
};
