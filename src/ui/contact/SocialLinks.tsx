import { useI18n } from '@/i18n/I18nProvider';
import { CONTACT } from '@/ui/contact/constants';
import { Icon } from '@/ui/icon/Icon';

export const SocialLinks = ({ className }: { readonly className?: string }) => {
  const { t } = useI18n();
  const links = [
    { icon: 'github', href: CONTACT.github, label: t('links.github') },
    { icon: 'linkedin', href: CONTACT.linkedin, label: t('links.linkedin') },
    { icon: 'instagram', href: CONTACT.instagram, label: t('links.instagram') },
    {
      icon: 'email',
      href: `mailto:${CONTACT.email}`,
      label: t('links.email', { email: CONTACT.email }),
    },
  ] as const;
  return links.map((link) => (
    <a
      key={link.icon}
      className={['zt-icone-btn', className].filter(Boolean).join(' ')}
      href={link.href}
      aria-label={link.label}
    >
      <Icon name={link.icon} />
    </a>
  ));
};
