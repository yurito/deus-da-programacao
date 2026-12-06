export interface GlyphPath {
  readonly d: string;
  readonly fill?: boolean;
  readonly className?: string;
}

export interface GlyphLayer {
  readonly group?: string;
  readonly paths: readonly GlyphPath[];
}

export interface Glyph {
  readonly rotate?: number;
  readonly layers: readonly GlyphLayer[];
}
