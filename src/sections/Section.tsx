import { useLayout } from '@/layout/LayoutProvider';
import type { SectionId } from '@/navigation/map';
import { About } from '@/sections/about/About';
import { Home } from '@/sections/home/Home';
import { Journey } from '@/sections/journey/Journey';
import { Projects } from '@/sections/projects/Projects';
import { SectionPlaceholder } from '@/sections/SectionPlaceholder';
import { EdgeTabs } from '@/ui/chrome/EdgeTabs';

const SectionContent = ({ id }: { readonly id: SectionId }) => {
  if (id === 'inicio') return <Home />;
  if (id === 'sobre') return <About />;
  if (id === 'projetos') return <Projects />;
  if (id === 'trajetoria') return <Journey />;
  return <SectionPlaceholder id={id} />;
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
