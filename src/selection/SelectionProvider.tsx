import {
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';

import { useNavigation } from '@/navigation/NavigationProvider';

export interface CarouselHandle {
  readonly canStep: (delta: number) => boolean;
  readonly follow: (shift: number) => void;
  readonly release: (delta: number) => void;
}

interface Selection {
  readonly project: number;
  readonly job: number;
  readonly caseIndex: number;
  readonly showProject: (index: number) => void;
  readonly showJob: (index: number) => void;
  readonly openCase: (index: number) => void;
  readonly showCase: (index: number) => void;
  readonly carouselRef: RefObject<CarouselHandle | null>;
}

const SelectionContext = createContext<Selection | null>(null);

export const SelectionProvider = ({ children }: { readonly children: ReactNode }) => {
  const { go } = useNavigation();
  const [project, showProject] = useState(0);
  const [job, showJob] = useState(0);
  const [caseIndex, showCase] = useState(0);
  const carouselRef = useRef<CarouselHandle | null>(null);

  const openCase = useCallback(
    (index: number) => {
      showCase(index);
      go('cases', { focus: true });
    },
    [go],
  );

  const value = useMemo(
    () => ({ project, job, caseIndex, showProject, showJob, openCase, showCase, carouselRef }),
    [project, job, caseIndex, openCase],
  );
  return <SelectionContext value={value}>{children}</SelectionContext>;
};

export const useSelection = () => {
  const selection = use(SelectionContext);
  if (!selection) throw new Error('useSelection needs a SelectionProvider.');
  return selection;
};
