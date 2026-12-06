import { useLayout } from '@/layout/LayoutProvider';
import { HomeFull } from '@/sections/home/HomeFull';
import { HomePhone } from '@/sections/home/HomePhone';
import { HomeSide } from '@/sections/home/HomeSide';

export const Home = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <HomeFull />;
  if (band.id === 'phone') return <HomePhone />;
  return <HomeSide band={band.id} />;
};
