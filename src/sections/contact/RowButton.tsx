import { useI18n } from '@/i18n/I18nProvider';
import type { ReceiptRow } from '@/sections/contact/rows';
import { useCopyEmail } from '@/sections/contact/useCopyEmail';
import { Icon } from '@/ui/icon/Icon';

interface RowButtonProps {
  readonly row: ReceiptRow;
  readonly className?: string;
}

const CopyButton = ({ className }: { readonly className?: string }) => {
  const { t } = useI18n();
  const { copied, copy } = useCopyEmail();
  return (
    <button
      type="button"
      className={[className, copied ? 'zt-is-feito' : ''].join(' ')}
      aria-label={t(copied ? 'contact.copied' : 'contact.copy')}
      onClick={copy}
    >
      <Icon name={copied ? 'concluido' : 'copiar'} />
    </button>
  );
};

export const RowButton = ({ row, className }: RowButtonProps) => {
  if (row.action === 'copy') return <CopyButton className={className} />;
  if (row.action === 'none' || !row.href) return <span />;
  return (
    <a
      className={className}
      href={row.href}
      aria-label={row.hint}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name={row.action === 'whatsapp' ? 'whatsapp' : 'link-externo'} />
    </a>
  );
};
