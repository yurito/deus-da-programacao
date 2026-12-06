export interface SegmentShape {
  readonly size: number;
  readonly axis: 'x' | 'y';
  readonly arrow?: boolean;
  readonly reverse?: boolean;
}

export interface SegmentGauge {
  readonly thickness: number;
  readonly center: number;
  readonly arrowCut: number;
}

const ends = (shape: SegmentShape, gauge: SegmentGauge) => {
  const cut = shape.arrow ? gauge.arrowCut : 0;
  return shape.reverse ? [shape.size, cut] : [0, shape.size - cut];
};

export const segmentPath = (shape: SegmentShape, gauge: SegmentGauge) => {
  const [start = '0', end = '0'] = ends(shape, gauge).map(String);
  const mid = String(gauge.center);
  return shape.axis === 'x' ?
      `M ${start} ${mid} L ${end} ${mid}`
    : `M ${mid} ${start} L ${mid} ${end}`;
};

export const segmentKey = (segment: SegmentShape & { readonly x: number; readonly y: number }) =>
  [segment.x, segment.y, segment.axis].join('-');

export const segmentBox = (shape: SegmentShape, gauge: SegmentGauge) =>
  shape.axis === 'x' ?
    { width: shape.size, height: gauge.thickness }
  : { width: gauge.thickness, height: shape.size };
