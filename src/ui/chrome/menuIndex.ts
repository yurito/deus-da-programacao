import type { CSSProperties } from 'react';

import { SECTIONS, type SectionId } from '@/navigation/map';

export const menuIndexStyle = (section: SectionId) =>
  ({ '--zt-menu-i': SECTIONS.indexOf(section) }) as CSSProperties;
