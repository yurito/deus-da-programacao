import styles from '@/ui/chrome/DesktopChrome.module.scss';
import { Hud } from '@/ui/chrome/Hud';
import { Logo } from '@/ui/chrome/Logo';
import { PreferenceBar } from '@/ui/chrome/PreferenceBar';
import { SectionMenu } from '@/ui/chrome/SectionMenu';

export const DesktopChrome = () => (
  <>
    <Logo />
    <SectionMenu />
    <Hud />
    <PreferenceBar className={styles.preferences} />
  </>
);
