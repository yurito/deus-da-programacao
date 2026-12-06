import { useState } from 'react';

import { useNavigation } from '@/navigation/NavigationProvider';
import { CASE_IDS, PHONE_STEPS } from '@/sections/cases/data';
import { useSelection } from '@/selection/SelectionProvider';

const LAST_STEP = PHONE_STEPS.length - 1;
const LAST_CASE = CASE_IDS.length - 1;

const nextLabel = (step: number, caseIndex: number) => {
  if (step < LAST_STEP) return 'cases.phone.next';
  return caseIndex < LAST_CASE ? 'cases.phone.nextCase' : 'cases.phone.talk';
};

export const useCaseSteps = () => {
  const { go } = useNavigation();
  const { caseIndex, showCase } = useSelection();
  const [step, setStep] = useState(0);

  const pickCase = (index: number) => {
    showCase(index);
    setStep(0);
  };

  const forward = () => {
    if (step < LAST_STEP) setStep(step + 1);
    else if (caseIndex < LAST_CASE) pickCase(caseIndex + 1);
    else go('contato', { direction: 'baixo', focus: true });
  };

  const back = () => {
    if (step > 0) {
      setStep(step - 1);
      return;
    }
    if (caseIndex === 0) return;
    showCase(caseIndex - 1);
    setStep(LAST_STEP);
  };

  return {
    caseIndex,
    step,
    pickCase,
    showStep: setStep,
    forward,
    back,
    atStart: step === 0 && caseIndex === 0,
    nextKey: nextLabel(step, caseIndex),
  } as const;
};
