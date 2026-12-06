import { useId, type CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { FULL_JOBS, ROLE_SEPARATOR, type FullJobEntry } from '@/sections/journey/data';
import { JobAction } from '@/sections/journey/JobAction';
import styles from '@/sections/journey/JourneyFull.module.scss';
import { useSelection } from '@/selection/SelectionProvider';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

const FIRST_ITEM_INDEX = 2;

const Detail = ({ job }: { readonly job: FullJobEntry }) => {
  const { t } = useI18n();
  const roles = t(`journey.jobs.${job.id}.roles`).split(ROLE_SEPARATOR);
  return (
    <div className={['zt-card zt-cor--clara zt-entra--tece-d', styles.card].join(' ')}>
      <span className="zt-card__kente" />
      <p className="zt-overline">{t(`journey.periods.${job.id}`)}</p>
      <h2 className={['zt-display-m', styles.company].join(' ')}>
        {t(`journey.jobs.${job.id}.company`)}
      </h2>
      <div className={styles.roles}>
        {roles.map((role) => (
          <span key={role} className={styles.role}>
            {role}
          </span>
        ))}
      </div>
      <p className={['zt-corpo-g', styles.body].join(' ')}>{t(`journey.jobs.${job.id}.body`)}</p>
      <ChipList chips={job.chips} className={styles.chips} />
      <div className={styles.action}>
        {job.action ?
          <JobAction action={job.action} />
        : null}
      </div>
    </div>
  );
};

const Stops = ({ detailId }: { readonly detailId: string }) => {
  const { t } = useI18n();
  const { job, showJob } = useSelection();
  return (
    <ol className={styles.list}>
      {FULL_JOBS.map((entry, position) => (
        <li
          key={entry.id}
          className={[
            'zt-entra--desdobra',
            styles.item,
            position === job ? styles.chosen : '',
          ].join(' ')}
          style={{ '--zt-i': position + FIRST_ITEM_INDEX } as CSSProperties}
        >
          <span className={['zt-no', position ? 'zt-no--passado' : 'zt-no--atual'].join(' ')} />
          <button
            type="button"
            className={styles.stop}
            aria-pressed={position === job}
            aria-controls={detailId}
            onClick={() => {
              showJob(position);
            }}
          >
            <span className={styles.period}>{t(`journey.periods.${entry.id}`)}</span>
            <span className={styles.name}>{t(`journey.jobs.${entry.id}.company`)}</span>
            <span className="zt-legenda zt-cor-suave">
              {t(`journey.jobs.${entry.id}.roles`).split(ROLE_SEPARATOR)[0]}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
};

export const JourneyFull = () => {
  const { t } = useI18n();
  const { job } = useSelection();
  const detailId = useId();
  const selected = Math.max(job, 0);
  const entry = FULL_JOBS[selected] ?? FULL_JOBS[0];
  return (
    <>
      <div className={styles.header}>
        <div className="zt-entra--desdobra">
          <span className="zt-categoria zt-categoria--contorno">
            <Icon name="trajetoria" />
            {t('sections.trajetoria')}
          </span>
        </div>
        <h1
          className={['zt-display-m zt-entra--desdobra', styles.title].join(' ')}
          id="h-trajetoria"
          tabIndex={-1}
        >
          {t('sections.trajetoria')}
        </h1>
        <p className={['zt-corpo-g zt-entra--desdobra', styles.lede].join(' ')}>
          {t('journey.intro')}
        </p>
      </div>
      <Stops detailId={detailId} />
      <div className={styles.detail} id={detailId} aria-live="polite">
        {entry ?
          <Detail key={entry.id} job={entry} />
        : null}
      </div>
    </>
  );
};
