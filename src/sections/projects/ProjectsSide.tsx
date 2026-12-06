import { m } from 'motion/react';

import { useI18n } from '@/i18n/I18nProvider';
import { SIDE_TYPE, type SideBand } from '@/layout/sideType';
import { TRACKS } from '@/sections/projects/constants';
import { SIDE_PROJECTS } from '@/sections/projects/data';
import styles from '@/sections/projects/ProjectsSide.module.scss';
import { useTrack, type TrackControls } from '@/sections/projects/useTrack';
import { useTrackDrag } from '@/sections/projects/useTrackDrag';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

interface TrackProps {
  readonly controls: TrackControls;
}

const Gallery = ({ band, controls }: TrackProps & { readonly band: SideBand }) => {
  const { t } = useI18n();
  const drag = useTrackDrag(TRACKS[band], controls);
  return (
    <div
      className={['zt-entra--tece-d', styles.gallery].join(' ')}
      role="region"
      aria-roledescription={t('projects.carousel')}
      aria-label={t('projects.side.gallery')}
      {...drag}
    >
      <m.div className={styles.track} style={{ x: controls.x }}>
        {SIDE_PROJECTS.map((card, position) => (
          <article
            key={card.id}
            className={[
              'zt-card',
              `zt-cor--${card.color}`,
              styles.card,
              position === controls.index ? '' : styles.far,
            ].join(' ')}
            aria-roledescription={t('projects.slide')}
            aria-label={t('projects.side.slideLabel', {
              index: position + 1,
              total: controls.count,
            })}
            onFocus={() => {
              controls.select(position);
            }}
          >
            <span className="zt-card__kente" />
            <p className="zt-overline zt-card__rotulo">
              {t(`projects.side.items.${card.id}.client`)}
            </p>
            <h2 className="zt-titulo-3">{t(`projects.side.items.${card.id}.title`)}</h2>
            <p className="zt-legenda">{t(`projects.side.items.${card.id}.body`)}</p>
            <ChipList chips={card.chips} className={styles.chips} />
          </article>
        ))}
      </m.div>
    </div>
  );
};

const Controls = ({ controls }: TrackProps) => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--tece', styles.controls].join(' ')}>
      <button
        type="button"
        className="zt-icone-btn"
        aria-label={t('projects.previous')}
        onClick={() => {
          controls.move(-1);
        }}
      >
        <Icon name="seta-esquerda" />
      </button>
      {SIDE_PROJECTS.map((card, position) => (
        <button
          key={card.id}
          type="button"
          className={styles.dot}
          aria-label={t('projects.side.dot', { index: position + 1 })}
          aria-pressed={position === controls.index}
          onClick={() => {
            controls.select(position);
          }}
        >
          <span
            className={[
              'zt-no',
              position === controls.index ? 'zt-no--atual' : 'zt-no--apagado',
            ].join(' ')}
          />
        </button>
      ))}
      <button
        type="button"
        className="zt-icone-btn"
        aria-label={t('projects.next')}
        onClick={() => {
          controls.move(1);
        }}
      >
        <Icon name="seta-direita" />
      </button>
    </div>
  );
};

export const ProjectsSide = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  const controls = useTrack(TRACKS[band]);
  return (
    <div className={[styles.stage, styles[band]].join(' ')}>
      <div className={styles.top}>
        <div className={['zt-entra--tece', styles.category].join(' ')}>
          <span className="zt-categoria zt-categoria--contorno zt-cor--esmeralda">
            <Icon name="projeto" />
            {t('sections.projetos')}
          </span>
          <span className="zt-rotulo">{t('projects.side.tag')}</span>
        </div>
        <h1
          className={[SIDE_TYPE[band].title, 'zt-entra--tece-d', styles.title].join(' ')}
          id="h-projetos"
          tabIndex={-1}
        >
          {t('sections.projetos')}
        </h1>
        <p className={[SIDE_TYPE[band].body, 'zt-entra--tece', styles.lede].join(' ')}>
          {t('projects.side.intro')}
        </p>
      </div>
      <Gallery band={band} controls={controls} />
      <Controls controls={controls} />
    </div>
  );
};
