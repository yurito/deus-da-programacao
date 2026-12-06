import { Suspense } from 'react';

import { useLayout } from '@/layout/LayoutProvider';
import type { SectionId } from '@/navigation/map';
import { Home } from '@/sections/home/Home';
import { LAZY_SECTIONS } from '@/sections/loaders';
import { EdgeTabs } from '@/ui/chrome/EdgeTabs';

const SectionContent = ({ id }: { readonly id: SectionId }) => {
  if (id === 'inicio') return <Home />;
  const Lazy = LAZY_SECTIONS[id];
  return (
    <Suspense fallback={null}>
      <Lazy />
    </Suspense>
  );
};

export const Section = ({ id }: { readonly id: SectionId }) => {
  const { band } = useLayout();
  return (
    <>
      <SectionContent id={id} />
      {band.id === 'full' ?
        <EdgeTabs id={id} />
      : null}
    </>
  );
};
