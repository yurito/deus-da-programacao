import { useId, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { Arrowhead } from '@/sections/cases/Arrowhead';
import { SIDE_ARROW } from '@/sections/cases/constants';
import type { CaseId } from '@/sections/cases/data';
import { segmentBox, segmentKey, segmentPath } from '@/sections/cases/segment';
import { SIDE_DIAGRAM, SIDE_DIAGRAMS } from '@/sections/cases/side/constants';
import styles from '@/sections/cases/side/SideDiagram.module.scss';

type Diagram = (typeof SIDE_DIAGRAMS)[CaseId];
type Segment = Diagram['segments'][number];

const Track = ({ segment, marker }: { readonly segment: Segment; readonly marker: string }) => {
  const box = segmentBox(segment, SIDE_DIAGRAM);
  const grow = 'growEnd' in segment ? styles.growEnd : '';
  return (
    <svg
      className={[styles.segment, segment.axis === 'y' ? styles.down : '', grow].join(' ')}
      width={box.width}
      height={box.height}
      style={{ left: segment.x, top: segment.y, '--o': segment.order } as CSSProperties}
      aria-hidden="true"
    >
      <path
        d={segmentPath(segment, SIDE_DIAGRAM)}
        markerEnd={'arrow' in segment ? `url(#${marker})` : undefined}
      />
    </svg>
  );
};

type Card = Diagram['cards'][number];
type Pulse = Diagram['pulses'][number];

const CardBox = ({
  caseId,
  card,
  position,
}: {
  readonly caseId: CaseId;
  readonly card: Card;
  readonly position: number;
}) => {
  const { t } = useI18n();
  return (
    <div
      className={styles.card}
      style={
        {
          left: card.x,
          top: card.y,
          width: card.w,
          height: card.h,
          '--i': position,
        } as CSSProperties
      }
    >
      <div className={[styles.face, styles[card.tone]].join(' ')}>
        <span className={styles.pin} aria-hidden="true" />
        <b>{t(`cases.items.${caseId}.sideBoxes.${card.id}.title`)}</b>
        <span className={styles.sub}>{t(`cases.items.${caseId}.sideBoxes.${card.id}.sub`)}</span>
      </div>
    </div>
  );
};

const PulseDot = ({ pulse }: { readonly pulse: Pulse }) => (
  <i
    className={styles.pulse}
    aria-hidden="true"
    style={
      {
        left: pulse.x,
        top: pulse.y,
        '--tx': `${String(pulse.tx)}px`,
        '--ty': `${String(pulse.ty)}px`,
        '--o': pulse.order,
      } as CSSProperties
    }
  />
);

export const SideDiagram = ({ caseId }: { readonly caseId: CaseId }) => {
  const { t } = useI18n();
  const marker = useId();
  const diagram = SIDE_DIAGRAMS[caseId];
  const note = diagram.note;
  return (
    <div
      className={styles.diagram}
      role="group"
      aria-label={t(`cases.items.${caseId}.side.diagram`)}
    >
      <Arrowhead id={marker} shape={SIDE_ARROW} className={styles.defs} />
      {diagram.segments.map((segment) => (
        <Track key={segmentKey(segment)} segment={segment} marker={marker} />
      ))}
      {diagram.cards.map((card, position) => (
        <CardBox key={card.id} caseId={caseId} card={card} position={position} />
      ))}
      <span
        className={styles.note}
        style={{ left: note.x, top: note.y, width: note.w, textAlign: note.align }}
      >
        {t(`cases.items.${caseId}.side.note`)}
      </span>
      {diagram.pulses.map((pulse) => (
        <PulseDot
          key={`${String(pulse.x)}-${String(pulse.y)}-${String(pulse.tx)}-${String(pulse.ty)}`}
          pulse={pulse}
        />
      ))}
    </div>
  );
};
