import { CASE_IDS } from '@/sections/cases/data';
import { useSelection } from '@/selection/SelectionProvider';
import { useTabs } from '@/ui/tabs/useTabs';

export const useCaseTabs = () => {
  const { caseIndex, showCase } = useSelection();
  const { tab, panel } = useTabs(CASE_IDS.length, [caseIndex, showCase]);
  return { tab, panel, id: CASE_IDS[caseIndex] ?? 'sre' } as const;
};
