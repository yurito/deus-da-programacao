import type { CSSProperties } from 'react';

import styles from '@/ui/symbol/MaskSymbol.module.scss';

interface MaskSymbolProps {
  readonly src: string;
  readonly className?: string;
}

export const MaskSymbol = ({ src, className }: MaskSymbolProps) => (
  <span
    className={[styles.symbol, className].filter(Boolean).join(' ')}
    style={{ '--symbol': `url("${src}")` } as CSSProperties}
    aria-hidden="true"
  />
);
