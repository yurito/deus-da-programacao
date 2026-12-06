import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeToggle } from '@/ui/preferences/ThemeToggle';

export const PreferenceBar = ({ className }: { readonly className?: string }) => (
  <div className={className}>
    <ThemeToggle />
    <LanguageSwitch />
  </div>
);
