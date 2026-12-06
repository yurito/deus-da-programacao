import styles from '@/ui/burst/Burst.module.scss';
import { PARTICLE_COUNT } from '@/ui/burst/constants';
import type { BurstState } from '@/ui/burst/useBurst';

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, index) => index);

interface BurstProps {
  readonly burst: BurstState | null;
  readonly variant: 'wide' | 'phone';
}

export const Burst = ({ burst, variant }: BurstProps) =>
  burst ?
    <span
      className={['zt-estouro', `zt-estouro--${burst.phase}`, styles[variant]].join(' ')}
      style={{ left: burst.x, top: burst.y }}
      aria-hidden="true"
    >
      <i className="zt-estouro__anel" />
      {PARTICLES.map((index) => (
        <i key={index} className="zt-particula" />
      ))}
    </span>
  : null;
