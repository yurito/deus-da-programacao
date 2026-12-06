import { m } from 'motion/react';
import type { CSSProperties } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { CardFooter } from '@/sections/projects/CardFooter';
import { TRACKS } from '@/sections/projects/constants';
import { PHONE_PROJECTS, type FooterCard } from '@/sections/projects/data';
import { StepArrow } from '@/sections/projects/StepArrow';
import styles from '@/sections/projects/ProjectsPhone.module.scss';
import { useCarouselHandle } from '@/sections/projects/useCarouselHandle';
import { useTrack, type TrackControls } from '@/sections/projects/useTrack';
import { ChipList } from '@/ui/chips/ChipList';
import { MobileEdgeTabs } from '@/ui/chrome/MobileEdgeTabs';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';
import { Icon } from '@/ui/icon/Icon';

interface TrackProps {
  readonly controls: TrackControls;
}

const ENTRANCES = ['zt-entra--tece', 'zt-entra--tece-d'] as const;

const Card = ({ card, position }: { readonly card: FooterCard; readonly position: number }) => {
  const { t } = useI18n();
  return (
    <article
      className={[
        'zt-card',
        `zt-cor--${card.color}`,
        ENTRANCES[position % ENTRANCES.length],
        styles.card,
      ].join(' ')}
      style={{ '--zt-i': position } as CSSProperties}
      aria-label={t(`projects.phone.items.${card.id}.title`)}
    >
      <span className="zt-card__kente" />
      <div className={styles.overline}>
        <p className="zt-overline zt-card__rotulo">{t(`projects.phone.items.${card.id}.client`)}</p>
        <Icon name="projeto" size="g" />
      </div>
      <h2 className="zt-titulo-3">{t(`projects.phone.items.${card.id}.title`)}</h2>
      <p className={['zt-corpo', styles.body].join(' ')}>
        {t(`projects.phone.items.${card.id}.body`)}
      </p>
      <ChipList chips={card.chips} className={styles.chips} />
      <CardFooter footer={card.footer} className={styles.foot} />
    </article>
  );
};

const Pages = ({ controls }: TrackProps) => {
  const { t } = useI18n();
  return (
    <div className={styles.pages}>
      <StepArrow controls={controls} delta={-1} className="zt-btn zt-btn--icone zt-btn--p" />
      <div className={styles.dots} aria-hidden="true">
        {PHONE_PROJECTS.map((card, position) => (
          <i key={card.id} className={position === controls.index ? styles.on : undefined} />
        ))}
      </div>
      <p className={['zt-rotulo', styles.count].join(' ')} aria-live="polite">
        {t('projects.phone.count', { index: controls.index + 1, total: controls.count })}
      </p>
      <StepArrow controls={controls} delta={1} className="zt-btn zt-btn--icone zt-btn--p" />
    </div>
  );
};

export const ProjectsPhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  const controls = useTrack(TRACKS.phone);
  useCarouselHandle(controls);
  return (
    <div className={[styles.projects, compact ? styles.compact : ''].join(' ')}>
      <MobileTopBar id="projetos" />
      <div className={styles.heading}>
        <h1 className="zt-titulo-2 zt-entra--sobe" id="h-projetos" tabIndex={-1}>
          {t('projects.phone.title')}
        </h1>
        <p className={['zt-legenda zt-entra--sobe', styles.lede].join(' ')}>
          {t('projects.phone.intro')}
        </p>
      </div>
      <div
        className={styles.window}
        data-carousel
        role="group"
        aria-roledescription={t('projects.carousel')}
        aria-label={t('sections.projetos')}
      >
        <m.div className={styles.track} style={{ x: controls.x }}>
          {PHONE_PROJECTS.map((card, position) => (
            <Card key={card.id} card={card} position={position} />
          ))}
        </m.div>
      </div>
      <Pages controls={controls} />
      <MobileEdgeTabs id="projetos" className={styles.edge} />
    </div>
  );
};
