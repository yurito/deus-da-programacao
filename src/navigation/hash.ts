import { isSection, type SectionId } from '@/navigation/map';

const PREFIX = '#/';

export const hashFor = (section: SectionId) => `${PREFIX}${section}`;

export const sectionFromHash = (hash: string): SectionId => {
  const name = hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : '';
  return isSection(name) ? name : 'inicio';
};
