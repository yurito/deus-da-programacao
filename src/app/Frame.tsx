import type { CSSProperties, ReactNode } from 'react';

import styles from '@/app/Portfolio.module.scss';
import { useLayout } from '@/layout/LayoutProvider';

export const Frame = ({ children }: { readonly children: ReactNode }) => {
  const { band, scale } = useLayout();
  if (band.id === 'phone') {
    return <div className={[styles.frame, styles.fluid].join(' ')}>{children}</div>;
  }
  const style = { width: band.width, height: band.height, '--stage-scale': scale } as CSSProperties;
  return (
    <div className={[styles.frame, styles.scaled].join(' ')} style={style}>
      {children}
    </div>
  );
};
