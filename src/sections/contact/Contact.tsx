import { useLayout } from '@/layout/LayoutProvider';
import { ContactFull } from '@/sections/contact/ContactFull';
import { ContactPhone } from '@/sections/contact/ContactPhone';
import { ContactSide } from '@/sections/contact/ContactSide';

export const Contact = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <ContactFull />;
  if (band.id === 'phone') return <ContactPhone />;
  return <ContactSide band={band.id} />;
};
