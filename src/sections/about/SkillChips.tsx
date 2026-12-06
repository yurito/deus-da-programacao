import type { CSSProperties } from 'react';

import type { SkillLayer } from '@/sections/about/data';

interface SkillChipsProps {
  readonly layer: SkillLayer;
  readonly className?: string;
  readonly chipClassName?: string;
}

export const SkillChips = ({ layer, className, chipClassName }: SkillChipsProps) => (
  <div className={className}>
    {layer.skills.map((skill, index) => (
      <span
        key={skill}
        className={['zt-chip', `zt-chip--${layer.id}`, chipClassName].filter(Boolean).join(' ')}
        style={{ '--zt-i': index } as CSSProperties}
      >
        {skill}
      </span>
    ))}
  </div>
);
