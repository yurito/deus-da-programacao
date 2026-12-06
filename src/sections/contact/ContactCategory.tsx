import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/ui/icon/Icon';

export const ContactCategory = ({ className }: { readonly className?: string }) => {
  const { t } = useI18n();
  return (
    <span className={['zt-categoria zt-categoria--contorno', className].filter(Boolean).join(' ')}>
      <Icon name="contato" />
      {t('sections.contato')}
    </span>
  );
};
