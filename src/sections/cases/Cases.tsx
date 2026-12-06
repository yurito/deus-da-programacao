import { useLayout } from '@/layout/LayoutProvider';
import { CasesFull } from '@/sections/cases/full/CasesFull';
import { CasesPhone } from '@/sections/cases/phone/CasesPhone';
import { CasesSide } from '@/sections/cases/side/CasesSide';

export const Cases = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <CasesFull />;
  if (band.id === 'phone') return <CasesPhone />;
  return <CasesSide band={band.id} />;
};
