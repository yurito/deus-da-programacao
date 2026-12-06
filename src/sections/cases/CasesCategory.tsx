import { useI18n } from '@/i18n/I18nProvider';
import { Icon } from '@/ui/icon/Icon';

export const CasesCategory = () => {
  const { t } = useI18n();
  return (
    <span className="zt-categoria zt-categoria--contorno">
      <Icon name="case" />
      {t('sections.cases')}
    </span>
  );
};
