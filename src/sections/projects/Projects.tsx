import { useLayout } from '@/layout/LayoutProvider';
import { ProjectsFull } from '@/sections/projects/ProjectsFull';
import { ProjectsPhone } from '@/sections/projects/ProjectsPhone';
import { ProjectsSide } from '@/sections/projects/ProjectsSide';

export const Projects = () => {
  const { band } = useLayout();
  if (band.id === 'full') return <ProjectsFull />;
  if (band.id === 'phone') return <ProjectsPhone />;
  return <ProjectsSide band={band.id} />;
};
