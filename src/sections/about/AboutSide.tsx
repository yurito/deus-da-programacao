import { useI18n } from '@/i18n/I18nProvider';
import styles from '@/sections/about/AboutSide.module.scss';
import { AiPanel, CertificationsPanel, SkillsPanel } from '@/sections/about/SidePanels';
import { CvButton } from '@/ui/contact/CvButton';
import { Icon } from '@/ui/icon/Icon';
import { useTabs } from '@/ui/tabs/useTabs';

type SideBand = 'laptop' | 'tablet';

const TYPE: Readonly<Record<SideBand, { title: string; body: string }>> = {
  laptop: { title: 'zt-titulo-2', body: 'zt-corpo' },
  tablet: { title: 'zt-titulo-3', body: 'zt-legenda' },
};

const TABS = [
  { label: 'tabAi', Panel: AiPanel },
  { label: 'tabSkills', Panel: SkillsPanel },
  { label: 'tabCertifications', Panel: CertificationsPanel },
] as const;

const Editorial = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  const body = [TYPE[band].body, 'zt-entra--sobe', styles.body].join(' ');
  return (
    <div className={styles.editorial}>
      <div className={['zt-entra--sobe', styles.category].join(' ')}>
        <span className="zt-categoria zt-categoria--contorno zt-cor--marsala">
          <Icon name="seta-direita" />
          {t('sections.sobre')}
        </span>
        <span className="zt-rotulo">{t('about.side.tag')}</span>
      </div>
      <h1
        className={[TYPE[band].title, 'zt-entra--sobe', styles.title].join(' ')}
        id="h-sobre"
        tabIndex={-1}
      >
        {t('about.side.titleStart')}{' '}
        <span className="zt-cor-destaque-display">{t('about.side.titleMark')}</span>{' '}
        {t('about.side.titleEnd')}
      </h1>
      <p className={body}>{t('about.side.lede')}</p>
      <p className={body}>{t('about.side.path')}</p>
      <div className={['zt-entra--sobe', styles.cv].join(' ')}>
        <CvButton className="zt-btn--p" />
      </div>
    </div>
  );
};

const Context = () => {
  const { t } = useI18n();
  const { index, tab, panel } = useTabs(TABS.length);
  const Panel = TABS[index]?.Panel ?? AiPanel;
  return (
    <aside
      className={['zt-entra--sobe', styles.context].join(' ')}
      aria-label={t('about.side.context')}
    >
      <div className={styles.tabs} role="tablist" aria-label={t('about.side.tabs')}>
        {TABS.map((item, position) => (
          <button key={item.label} className="zt-tab" {...tab(position)}>
            {t(`about.side.${item.label}`)}
            <span className="zt-tab__no" />
          </button>
        ))}
      </div>
      <div className={styles.panel} {...panel}>
        <Panel key={index} />
      </div>
    </aside>
  );
};

export const AboutSide = ({ band }: { readonly band: SideBand }) => {
  const { t } = useI18n();
  return (
    <div className={[styles.stage, styles[band]].join(' ')}>
      <div className={['zt-entra--cortina', styles.lateral].join(' ')} aria-hidden="true">
        <span className="zt-lateral">{t('sections.sobre')}</span>
      </div>
      <Editorial band={band} />
      <Context />
    </div>
  );
};
