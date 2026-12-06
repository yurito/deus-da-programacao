import type { CSSProperties } from 'react';

import bust from '@/assets/home/bust.svg';
import type { HaloSize } from '@/sections/home/constants';
import { ORBIT_SYMBOLS } from '@/sections/home/orbit';
import { MaskSymbol } from '@/ui/symbol/MaskSymbol';

interface HaloProps {
  readonly size: HaloSize;
  readonly alt?: string;
  readonly figureClassName?: string;
}

const Orbit = ({ size }: { readonly size: HaloSize }) => (
  <div
    className="zt-orbita"
    style={
      {
        '--n': ORBIT_SYMBOLS.length,
        '--raio': `${String(size.radius)}px`,
        '--zt-orbita-item': `${String(size.item)}px`,
      } as CSSProperties
    }
  >
    {ORBIT_SYMBOLS.map((src, index) => (
      <span key={src} className="zt-orbita__item" style={{ '--i': index } as CSSProperties}>
        <span className="zt-orbita__simbolo">
          <MaskSymbol src={src} />
        </span>
      </span>
    ))}
  </div>
);

export const Halo = ({ size, alt = '', figureClassName }: HaloProps) => (
  <div
    className="zt-halo zt-halo--claro zt-entra--orbita"
    style={{ '--zt-halo-tam': `${String(size.size)}px` } as CSSProperties}
  >
    <div className="zt-halo__raios" />
    <div className="zt-halo__disco" />
    <div className="zt-halo__luz" />
    <Orbit size={size} />
    <img
      className={['zt-halo__figura', figureClassName].filter(Boolean).join(' ')}
      src={bust}
      alt={alt}
      draggable={false}
    />
  </div>
);
