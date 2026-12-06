interface Edge {
  readonly id: string;
  readonly from: string;
  readonly to: string;
}

const grow = (edges: readonly Edge[], lit: Set<string>) =>
  edges.reduce((changed, edge) => {
    if (!lit.has(edge.to) || lit.has(edge.from)) return changed;
    lit.add(edge.from);
    return true;
  }, false);

/** Boxes and edges that lead into the target box, walking the edges backwards. */
export const pathTo = (edges: readonly Edge[], target: string) => {
  const boxes = new Set([target]);
  while (grow(edges, boxes));
  const lit = edges.filter((edge) => boxes.has(edge.from) && boxes.has(edge.to));
  return { boxes, edges: new Set(lit.map((edge) => edge.id)) };
};

export type LitPath = ReturnType<typeof pathTo>;
