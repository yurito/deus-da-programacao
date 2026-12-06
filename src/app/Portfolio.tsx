import styles from '@/app/Portfolio.module.scss';
import { CalmToggle } from '@/ui/preferences/CalmToggle';
import { LanguageSwitch } from '@/ui/preferences/LanguageSwitch';
import { ThemeToggle } from '@/ui/preferences/ThemeToggle';

export const Portfolio = () => (
  <main id="portfolio" className={['zt-raiz zt-cor--clara', styles.foundation].join(' ')}>
    <CalmToggle />
    <ThemeToggle />
    <LanguageSwitch />
  </main>
);
