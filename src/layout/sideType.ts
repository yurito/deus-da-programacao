export type SideBand = 'laptop' | 'tablet';

export const SIDE_TYPE: Readonly<Record<SideBand, { title: string; body: string }>> = {
  laptop: { title: 'zt-titulo-2', body: 'zt-corpo' },
  tablet: { title: 'zt-titulo-3', body: 'zt-legenda' },
};
