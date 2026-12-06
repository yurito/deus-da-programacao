import { useId, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { JOB_IDS, type JobId } from '@/sections/journey/data';
import styles from '@/sections/journey/JourneyPhone.module.scss';
import { useSelection } from '@/selection/SelectionProvider';
import { DownButton } from '@/ui/chrome/DownButton';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';

interface StopProps {
  readonly id: JobId;
  readonly position: number;
}

const Stop = ({ id, position }: StopProps) => {
  const { t } = useI18n();
  const { job, showJob } = useSelection();
  const detailId = useId();
  const open = position === job;
  return (
    <article
      className={['zt-timeline__item zt-entra--desdobra', styles.item].join(' ')}
      style={{ '--zt-i': position + 1 } as CSSProperties}
    >
      <span className={['zt-no', open ? 'zt-no--atual' : 'zt-no--passado'].join(' ')} />
      <button
        type="button"
        className={styles.head}
        aria-expanded={open}
        aria-controls={open ? detailId : undefined}
        onClick={() => {
          showJob(open ? -1 : position);
        }}
      >
        <span className={['zt-overline', styles.period].join(' ')}>
          {t(`journey.periods.${id}`)}
        </span>
        <span className={styles.company}>{t(`journey.phone.jobs.${id}.company`)}</span>
        <span className={['zt-legenda', styles.role].join(' ')}>
          {t(`journey.phone.jobs.${id}.roles`)}
        </span>
      </button>
      {open ?
        <p id={detailId} className={['zt-entra--desdobra', styles.detail].join(' ')}>
          {t(`journey.phone.jobs.${id}.body`)}
        </p>
      : null}
    </article>
  );
};

export const JourneyPhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  return (
    <div className={[styles.journey, compact ? styles.compact : ''].join(' ')}>
      <MobileTopBar id="trajetoria" />
      <h1
        className={['zt-titulo-2 zt-entra--sobe', styles.title].join(' ')}
        id="h-trajetoria"
        tabIndex={-1}
      >
        {t('journey.phone.title')}
      </h1>
      <div className={['zt-timeline-wrap', styles.timeline].join(' ')}>
        <div className={['zt-timeline', styles.line].join(' ')}>
          {JOB_IDS.map((id, position) => (
            <Stop key={id} id={id} position={position} />
          ))}
        </div>
      </div>
      <DownButton id="trajetoria" />
    </div>
  );
};
