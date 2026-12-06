export interface ArrowShape {
  readonly path: string;
  readonly size: number;
  readonly refX: number;
  readonly refY: number;
  readonly userSpace: boolean;
}

interface ArrowheadProps {
  readonly id: string;
  readonly shape: ArrowShape;
  readonly className?: string;
}

export const Arrowhead = ({ id, shape, className }: ArrowheadProps) => (
  <svg className={className} width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <marker
        id={id}
        orient="auto"
        markerWidth={shape.size}
        markerHeight={shape.size}
        refX={shape.refX}
        refY={shape.refY}
        markerUnits={shape.userSpace ? 'userSpaceOnUse' : 'strokeWidth'}
        overflow="visible"
      >
        <path d={shape.path} />
      </marker>
    </defs>
  </svg>
);
