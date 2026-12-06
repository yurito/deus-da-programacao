import { useId, useState, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import type { MessageKey } from '@/i18n/messages';
import { Arrowhead } from '@/sections/cases/Arrowhead';
import { FULL_ARROW } from '@/sections/cases/constants';
import type { CaseId } from '@/sections/cases/data';
import { FULL_DIAGRAM, FULL_DIAGRAMS } from '@/sections/cases/full/constants';
import styles from '@/sections/cases/full/FullDiagram.module.scss';
import { pathTo, type LitPath } from '@/sections/cases/full/path';
import { segmentBox, segmentKey, segmentPath } from '@/sections/cases/segment';

type Diagram = (typeof FULL_DIAGRAMS)[CaseId];
type Box = Diagram['boxes'][number];
type Segment = Diagram['segments'][number];

const litClass = (lit: LitPath | null, on: boolean) => {
  if (!lit) return '';
  return on ? styles.on : styles.off;
};

interface TrackProps {
  readonly segment: Segment;
  readonly lit: LitPath | null;
  readonly marker: string;
}

const Track = ({ segment, lit, marker }: TrackProps) => {
  const on = segment.edges.some((edge: string) => lit?.edges.has(edge));
  const box = segmentBox(segment, FULL_DIAGRAM);
  const dashed = 'dashed' in segment;
  const pulse = {
    '--len': `${String(segment.size)}px`,
    '--d': `${String(segment.delay)}s`,
  } as CSSProperties;
  return (
    <span
      className={[styles.track, dashed ? styles.dashed : '', litClass(lit, on)].join(' ')}
      style={{ left: segment.x, top: segment.y, ...box }}
      aria-hidden="true"
    >
      <svg width={box.width} height={box.height}>
        <path
          d={segmentPath(segment, FULL_DIAGRAM)}
          markerEnd={'arrow' in segment ? `url(#${marker})` : undefined}
        />
      </svg>
      <i
        className={[
          styles.pulse,
          segment.axis === 'y' ? styles.vertical : '',
          'reverse' in segment ? styles.reverse : '',
        ].join(' ')}
        style={pulse}
      />
    </span>
  );
};

interface BoxProps {
  readonly caseId: CaseId;
  readonly box: Box;
  readonly position: number;
  readonly lit: LitPath | null;
  readonly pinned: boolean;
  readonly onHover: (id: string | null) => void;
  readonly onPin: (id: string) => void;
}

const boxClass = (lit: LitPath | null, id: string, target: string | null) => {
  if (id === target) return [styles.on, styles.target].join(' ');
  return litClass(lit, Boolean(lit?.boxes.has(id)));
};

const DiagramBox = (props: BoxProps & { readonly target: string | null }) => {
  const { t } = useI18n();
  const { caseId, box, position, lit, pinned, onHover, onPin, target } = props;
  const prefix = `cases.items.${caseId}.boxes.${box.id}`;
  const title = t(`${prefix}.title` as MessageKey);
  const sub = t(`${prefix}.sub` as MessageKey);
  const leave = () => {
    onHover(null);
  };
  return (
    <button
      type="button"
      className={[
        'zt-entra--acende',
        styles.box,
        `zt-cor--${box.tone}`,
        boxClass(lit, box.id, target),
      ].join(' ')}
      style={
        {
          left: box.x,
          top: box.y,
          width: box.w,
          height: FULL_DIAGRAM.boxHeight,
          '--zt-i': position,
        } as CSSProperties
      }
      aria-pressed={pinned}
      aria-label={t('cases.box', { title, sub })}
      onMouseEnter={() => {
        onHover(box.id);
      }}
      onFocus={() => {
        onHover(box.id);
      }}
      onMouseLeave={leave}
      onBlur={leave}
      onClick={(event) => {
        event.stopPropagation();
        onPin(box.id);
      }}
    >
      <b>{title}</b>
      <small>{sub}</small>
    </button>
  );
};

export const FullDiagram = ({ caseId }: { readonly caseId: CaseId }) => {
  const { t } = useI18n();
  const marker = useId();
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const diagram = FULL_DIAGRAMS[caseId];
  const target = hover ?? pinned;
  const lit = target ? pathTo(diagram.edges, target) : null;
  const pin = (id: string) => {
    setPinned((current) => (current === id ? null : id));
  };
  return (
    <div className={styles.diagram} role="group" aria-label={t('cases.diagram')}>
      <Arrowhead id={marker} shape={FULL_ARROW} className={styles.defs} />
      {diagram.segments.map((segment) => (
        <Track key={segmentKey(segment)} segment={segment} lit={lit} marker={marker} />
      ))}
      {diagram.boxes.map((box, position) => (
        <DiagramBox
          key={box.id}
          caseId={caseId}
          box={box}
          position={position}
          lit={lit}
          target={target}
          pinned={pinned === box.id}
          onHover={setHover}
          onPin={pin}
        />
      ))}
    </div>
  );
};
