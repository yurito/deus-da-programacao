import { useId, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { SIDE_TYPE, type SideBand } from '@/layout/sideType';
import { SIDE_JOBS, type JobEntry } from '@/sections/journey/data';
import styles from '@/sections/journey/JourneySide.module.scss';
import { useSelection } from '@/selection/SelectionProvider';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

const FIRST_ITEM_INDEX = 2;

const Panel = ({ job, band }: { readonly job: JobEntry; readonly band: SideBand }) => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--sobe', styles.panel].join(' ')}>
      <span className="zt-rotulo zt-cor-destaque">{t(`journey.periods.${job.id}`)}</span>
      <h2 className={SIDE_TYPE[band].title}>{t(`journey.side.jobs.${job.id}.company`)}</h2>
      <p className={['zt-titulo-4', styles.roles].join(' ')}>
        {t(`journey.side.jobs.${job.id}.roles`)}
      </p>
      <p className={[SIDE_TYPE[band].body, styles.body].join(' ')}>
        {t(`journey.side.jobs.${job.id}.body`)}
      </p>
      <ChipList chips={job.chips} className={styles.chips} />
    </div>
  );
};

const Timeline = ({ detailId }: { readonly detailId: string }) => {
  const { t } = useI18n();
  const { job, showJob } = useSelection();
  return (
    <div className={['zt-timeline-wrap', styles.timeline].join(' ')}>
      <div className="zt-timeline">
        {SIDE_JOBS.map((entry, position) => (
          <article
            key={entry.id}
            className="zt-timeline__item zt-entra--desdobra"
            style={{ '--zt-i': position + FIRST_ITEM_INDEX } as CSSProperties}
          >
            <span
              className={[
                'zt-no',
                position === job ? 'zt-no--atual zt-no--g' : 'zt-no--passado',
              ].join(' ')}
            />
            <button
              type="button"
              className={styles.stop}
              aria-pressed={position === job}
              aria-controls={detailId}
              onClick={() => {
                showJob(position);
              }}
            >
              <span className="zt-rotulo">{t(`journey.periods.${entry.id}`)}</span>
              <b>{t(`journey.side.jobs.${entry.id}.company`)}</b>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export const JourneySide = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  const { job } = useSelection();
  const detailId = useId();
  const entry = SIDE_JOBS[Math.max(job, 0)] ?? SIDE_JOBS[0];
  return (
    <div className={[styles.stage, styles[band]].join(' ')}>
      <div className={['zt-entra--desdobra', styles.category].join(' ')}>
        <h1
          className="zt-categoria zt-categoria--contorno zt-cor--egeu"
          id="h-trajetoria"
          tabIndex={-1}
        >
          <Icon name="trajetoria" />
          {t('sections.trajetoria')}
        </h1>
        <span className="zt-rotulo">{t('journey.tag')}</span>
      </div>
      <Timeline detailId={detailId} />
      <div className={styles.detail} id={detailId} aria-live="polite">
        {entry ?
          <Panel key={entry.id} job={entry} band={band} />
        : null}
      </div>
    </div>
  );
};
