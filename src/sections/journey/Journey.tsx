import { useLayout } from '@/layout/LayoutProvider';
import { JourneyFull } from '@/sections/journey/JourneyFull';
import { JourneyPhone } from '@/sections/journey/JourneyPhone';
import { JourneySide } from '@/sections/journey/JourneySide';

export const Journey = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <JourneyFull />;
  if (band.id === 'phone') return <JourneyPhone />;
  return <JourneySide band={band.id} />;
};
