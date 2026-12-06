import { useLayout } from '@/layout/LayoutProvider';
import { AboutFull } from '@/sections/about/AboutFull';
import { AboutPhone } from '@/sections/about/AboutPhone';
import { AboutSide } from '@/sections/about/AboutSide';

export const About = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <AboutFull />;
  if (band.id === 'phone') return <AboutPhone />;
  return <AboutSide band={band.id} />;
};
