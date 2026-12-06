import { useI18n } from '@/i18n/I18nProvider';
import { MAP, neighbor, type Direction, type SectionId } from '@/navigation/map';
import { useNavigation } from '@/navigation/NavigationProvider';

export const useNeighborLinks = (id: SectionId, directions: readonly Direction[]) => {
  const { t } = useI18n();
  const { go } = useNavigation();
  return directions.flatMap((direction) => {
    const target = neighbor(id, direction);
    if (!target) return [];
    const open = () => {
      go(target, { direction, focus: true });
    };
    return [{ direction, name: t(`sections.${target}`), color: MAP[target].color, open }];
  });
};
