import { m } from 'motion/react';
import type { CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { CardFooter } from '@/sections/projects/CardFooter';
import { TRACKS } from '@/sections/projects/constants';
import { FULL_PROJECTS, type FooterCard } from '@/sections/projects/data';
import { ProjectGlyph } from '@/sections/projects/ProjectGlyph';
import { StepArrow } from '@/sections/projects/StepArrow';
import styles from '@/sections/projects/ProjectsFull.module.scss';
import { useTrack, type TrackControls } from '@/sections/projects/useTrack';
import { useTrackDrag } from '@/sections/projects/useTrackDrag';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

interface TrackProps {
  readonly controls: TrackControls;
}

const Dots = ({ controls }: TrackProps) => {
  const { t } = useI18n();
  return (
    <div className={styles.dots}>
      {FULL_PROJECTS.map((card, position) => (
        <button
          key={card.id}
          type="button"
          aria-label={t('projects.dot', {
            index: position + 1,
            name: t(`projects.items.${card.id}.title`),
          })}
          aria-current={position === controls.index}
          onClick={() => {
            controls.select(position);
          }}
        >
          <span
            className={[
              'zt-no zt-no--m',
              position === controls.index ? 'zt-no--atual' : 'zt-no--apagado',
            ].join(' ')}
          />
        </button>
      ))}
    </div>
  );
};

const Controls = ({ controls }: TrackProps) => (
  <div className={['zt-entra--tece-d', styles.controls].join(' ')}>
    <StepArrow controls={controls} delta={-1} className="zt-btn zt-btn--icone" />
    <Dots controls={controls} />
    <StepArrow controls={controls} delta={1} className="zt-btn zt-btn--icone" />
  </div>
);

interface CardProps extends TrackProps {
  readonly card: FooterCard;
  readonly position: number;
}

const Card = ({ card, position, controls }: CardProps) => {
  const { t } = useI18n();
  const title = t(`projects.items.${card.id}.title`);
  const near = position === controls.index;
  const select = () => {
    controls.select(position);
  };
  return (
    <div className="zt-entra--tece" style={{ '--zt-i': position } as CSSProperties}>
      <article
        className={[
          'zt-card zt-card--sem-canto',
          `zt-cor--${card.color}`,
          styles.card,
          near ? styles.near : styles.far,
        ].join(' ')}
        tabIndex={-1}
        aria-roledescription={t('projects.slide')}
        aria-label={t('projects.slideLabel', {
          index: position + 1,
          total: controls.count,
          name: title,
        })}
        onClick={select}
        onFocus={select}
      >
        <span className="zt-card__kente" />
        <div className={styles.top}>
          <div className={styles.heading}>
            <p className="zt-overline zt-card__rotulo zt-cor-destaque">
              {t(`projects.items.${card.id}.client`)}
            </p>
            <h2 className="zt-titulo-2">{title}</h2>
          </div>
          <ProjectGlyph id={card.id} className={styles.glyph} movingClassName={styles.moving} />
        </div>
        <p className="zt-corpo">{t(`projects.items.${card.id}.body`)}</p>
        <ChipList chips={card.chips} className={styles.chips} />
        <div className={styles.foot}>
          <CardFooter footer={card.footer} />
        </div>
      </article>
    </div>
  );
};

const Window = ({ controls }: TrackProps) => {
  const { t } = useI18n();
  const drag = useTrackDrag(TRACKS.full, controls);
  return (
    <div
      className={styles.window}
      role="region"
      aria-roledescription={t('projects.carousel')}
      aria-label={t('sections.projetos')}
      tabIndex={0}
      onScroll={(event) => {
        event.currentTarget.scrollTo(0, 0);
      }}
      {...drag}
    >
      <m.div className={styles.track} style={{ x: controls.x }}>
        {FULL_PROJECTS.map((card, position) => (
          <Card key={card.id} card={card} position={position} controls={controls} />
        ))}
      </m.div>
    </div>
  );
};

export const ProjectsFull = () => {
  const { t } = useI18n();
  const controls = useTrack(TRACKS.full);
  return (
    <>
      <div className={styles.header}>
        <div className={styles.intro}>
          <div className="zt-entra--tece">
            <span className="zt-categoria zt-categoria--contorno">
              <Icon name="projeto" />
              {t('sections.projetos')}
            </span>
          </div>
          <h1
            className={['zt-display-m zt-entra--tece', styles.title].join(' ')}
            id="h-projetos"
            tabIndex={-1}
          >
            {t('sections.projetos')}
          </h1>
          <p className={['zt-corpo-g zt-entra--tece', styles.lede].join(' ')}>
            {t('projects.intro')}
          </p>
        </div>
        <Controls controls={controls} />
      </div>
      <Window controls={controls} />
    </>
  );
};
