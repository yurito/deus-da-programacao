import { Fragment } from 'react';

import type { Glyph, GlyphLayer, GlyphPath } from '@/ui/icon/glyph';
import { GLYPHS, type IconName } from '@/ui/icon/glyphs';

type IconSize = 'p' | 'm' | 'g' | 'xg';

interface IconProps {
  readonly name: IconName;
  readonly size?: IconSize;
  readonly className?: string;
}

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '3',
  strokeLinecap: 'butt',
  strokeLinejoin: 'miter',
} as const;

const renderPath = (path: GlyphPath) =>
  path.fill ?
    <path key={path.d} className={path.className} d={path.d} fill="currentColor" />
  : <path key={path.d} className={path.className} d={path.d} {...STROKE} />;

const renderLayer = (layer: GlyphLayer) => {
  const key = layer.paths.map((path) => path.d).join();
  return layer.group ?
      <g key={key} className={layer.group}>
        {layer.paths.map(renderPath)}
      </g>
    : <Fragment key={key}>{layer.paths.map(renderPath)}</Fragment>;
};

const renderBody = (glyph: Glyph) => {
  const body = glyph.layers.map(renderLayer);
  return glyph.rotate === undefined ?
      body
    : <g transform={`rotate(${String(glyph.rotate)} 24 24)`}>{body}</g>;
};

export const Icon = ({ name, size, className }: IconProps) => {
  const classes = ['zt-icone', size && `zt-icone--${size}`, className].filter(Boolean).join(' ');
  return (
    <svg className={classes} data-icone={name} viewBox="0 0 48 48" aria-hidden="true">
      {renderBody(GLYPHS[name])}
    </svg>
  );
};
