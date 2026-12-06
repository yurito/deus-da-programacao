import { ACTIONS_GLYPHS } from '@/ui/icon/actions';
import { ARROWS_GLYPHS } from '@/ui/icon/arrows';
import { PREFERENCES_GLYPHS } from '@/ui/icon/preferences';
import { SECTIONS_GLYPHS } from '@/ui/icon/sections';

export const GLYPHS = {
  ...ARROWS_GLYPHS,
  ...SECTIONS_GLYPHS,
  ...ACTIONS_GLYPHS,
  ...PREFERENCES_GLYPHS,
};

export type IconName = keyof typeof GLYPHS;
