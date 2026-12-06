import type { CSSProperties } from 'react';

import type { ProjectId } from '@/sections/projects/data';
import { GLYPHS } from '@/sections/projects/glyphs';

const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 3 } as const;

interface ProjectGlyphProps {
  readonly id: ProjectId;
  readonly className: string | undefined;
  readonly movingClassName: string | undefined;
}

export const ProjectGlyph = ({ id, className, movingClassName }: ProjectGlyphProps) => {
  const art = GLYPHS[id];
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      style={{ '--turn': art.turn } as CSSProperties}
    >
      <path d={art.stroke} {...STROKE} />
      <g className={movingClassName}>
        {art.movingStroke ?
          <path d={art.movingStroke} {...STROKE} />
        : null}
        {art.movingFill ?
          <path d={art.movingFill} fill="currentColor" />
        : null}
      </g>
      {art.fill ?
        <path d={art.fill} fill="currentColor" />
      : null}
    </svg>
  );
};
