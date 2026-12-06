import { useI18n } from '@/i18n/I18nProvider';
import type { ProjectFooter } from '@/sections/projects/data';
import { useSelection } from '@/selection/SelectionProvider';
import { CONTACT } from '@/ui/contact/constants';
import { Icon } from '@/ui/icon/Icon';

interface CardFooterProps {
  readonly footer: ProjectFooter;
  readonly className?: string;
}

export const CardFooter = ({ footer, className }: CardFooterProps) => {
  const { t } = useI18n();
  const { openCase } = useSelection();
  const action = ['zt-btn zt-btn--fantasma', className].filter(Boolean).join(' ');
  if (footer.kind === 'case') {
    return (
      <button
        type="button"
        className={action}
        onClick={(event) => {
          event.stopPropagation();
          openCase(footer.index);
        }}
      >
        {t('projects.readCase')}
      </button>
    );
  }
  if (footer.kind === 'github') {
    return (
      <a className={action} href={CONTACT.github}>
        {t('projects.phone.github')}
        <Icon name="link-externo" size="p" />
      </a>
    );
  }
  return (
    <p className={['zt-legenda zt-cor-suave', className].filter(Boolean).join(' ')}>
      {t(footer.note)}
    </p>
  );
};
