import type { MessageKey } from '@/i18n/messages';
import { useI18n } from '@/i18n/I18nProvider';
import { CONTACT, whatsappHref } from '@/ui/contact/constants';

type RowAction = 'copy' | 'whatsapp' | 'external' | 'none';
type Translate = (key: MessageKey, options?: Record<string, string>) => string;

export interface ReceiptRow {
  readonly id: 'email' | 'whatsapp' | 'github' | 'linkedin' | 'instagram' | 'base' | 'languages';
  readonly label: string;
  readonly value: string;
  readonly href?: string;
  readonly hint?: string;
  readonly action: RowAction;
}

const buildRows = (t: Translate): ReceiptRow[] => [
  {
    id: 'email',
    label: t('contact.rows.email'),
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    action: 'copy',
  },
  {
    id: 'whatsapp',
    label: t('contact.rows.whatsapp'),
    value: CONTACT.phone,
    href: whatsappHref(t('contact.whatsappMessage')),
    hint: t('contact.whatsapp'),
    action: 'whatsapp',
  },
  {
    id: 'github',
    label: t('contact.rows.github'),
    value: CONTACT.githubHandle,
    href: CONTACT.github,
    hint: t('contact.openGithub'),
    action: 'external',
  },
  {
    id: 'linkedin',
    label: t('contact.rows.linkedin'),
    value: CONTACT.linkedinHandle,
    href: CONTACT.linkedin,
    hint: t('contact.openLinkedin'),
    action: 'external',
  },
  {
    id: 'instagram',
    label: t('contact.rows.instagram'),
    value: CONTACT.instagramHandle,
    href: CONTACT.instagram,
    hint: t('contact.openInstagram'),
    action: 'external',
  },
  { id: 'base', label: t('contact.rows.base'), value: t('contact.values.base'), action: 'none' },
];

const languagesRow = (t: Translate): ReceiptRow => ({
  id: 'languages',
  label: t('contact.rows.languages'),
  value: t('contact.values.languages'),
  action: 'none',
});

export const useReceiptRows = (withLanguages: boolean): readonly ReceiptRow[] => {
  const { t } = useI18n();
  const rows = buildRows(t);
  return withLanguages ? [...rows, languagesRow(t)] : rows;
};
