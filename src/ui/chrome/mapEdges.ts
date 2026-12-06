import { MAP, SECTIONS, type SectionId } from '@/navigation/map';

export interface MapEdge {
  readonly from: SectionId;
  readonly to: SectionId;
  readonly horizontal: boolean;
}

const edgesFrom = (from: SectionId): MapEdge[] => {
  const { direita, baixo } = MAP[from].neighbors;
  return [
    ...(direita ? [{ from, to: direita, horizontal: true }] : []),
    ...(baixo ? [{ from, to: baixo, horizontal: false }] : []),
  ];
};

export const MAP_EDGES: readonly MapEdge[] = SECTIONS.flatMap(edgesFrom);
