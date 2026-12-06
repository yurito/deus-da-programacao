import { useEffect, useRef, useState } from 'react';

import { useNavigation } from '@/navigation/NavigationProvider';
import { CV_PRINT } from '@/ui/contact/constants';

export type CvState = 'idle' | 'printing' | 'ready';

export const useCvReceipt = () => {
  const { still } = useNavigation();
  const [state, setState] = useState<CvState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const print = () => {
    clearTimeout(timer.current);
    setState('printing');
    timer.current = setTimeout(
      () => {
        setState('ready');
      },
      still ? CV_PRINT.stillMs : CV_PRINT.fullMs,
    );
  };

  return { state, print };
};
