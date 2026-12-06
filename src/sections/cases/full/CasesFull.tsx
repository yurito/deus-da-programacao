import { useI18n } from '@/i18n/I18nProvider';
import { CasesCategory } from '@/sections/cases/CasesCategory';
import { CASE_IDS, FULL_CHIPS, LEGEND, type CaseId } from '@/sections/cases/data';
import styles from '@/sections/cases/full/CasesFull.module.scss';
import { FullDiagram } from '@/sections/cases/full/FullDiagram';
import { useCaseTabs } from '@/sections/cases/useCaseTabs';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

const Story = ({ id }: { readonly id: CaseId }) => {
  const { t } = useI18n();
  return (
    <div className={styles.story}>
      <div className="zt-entra--tece">
        <p className={styles.label}>{t(`cases.items.${id}.client`)}</p>
        <h2 className={['zt-titulo-2', styles.heading].join(' ')}>
          {t(`cases.items.${id}.title`)}
        </h2>
      </div>
      <div className={['zt-entra--tece', styles.first].join(' ')}>
        <p className={styles.label}>{t('cases.labels.problem')}</p>
        <p className="zt-corpo">{t(`cases.items.${id}.full.problem`)}</p>
      </div>
      <div className={['zt-entra--tece', styles.second].join(' ')}>
        <p className={styles.label}>{t('cases.labels.quality')}</p>
        <p className="zt-corpo">{t(`cases.items.${id}.full.quality`)}</p>
      </div>
      <div className={['zt-entra--tece', styles.result].join(' ')}>
        <p className={styles.label}>{t('cases.labels.result')}</p>
        <p className="zt-titulo-4">{t(`cases.items.${id}.full.result`)}</p>
      </div>
    </div>
  );
};

const Architecture = ({ id }: { readonly id: CaseId }) => {
  const { t } = useI18n();
  return (
    <div className={styles.architecture}>
      <div className="zt-entra--tece-d">
        <p className={styles.label}>{t('cases.labels.architecture')}</p>
        <p className={['zt-corpo', styles.summary].join(' ')}>
          {t(`cases.items.${id}.full.architecture`)}
        </p>
      </div>
      <FullDiagram caseId={id} />
      <div className={['zt-entra--tece-d', styles.legend].join(' ')}>
        {LEGEND.map((entry) => (
          <span key={entry.key}>
            <i className={`zt-cor--${entry.tone}`} />
            {t(`cases.legend.${entry.key}`)}
          </span>
        ))}
        <span>{t('cases.legend.hint')}</span>
      </div>
      <div className={['zt-entra--tece-d', styles.stack].join(' ')}>
        <p className={styles.label}>{t('cases.labels.stack')}</p>
        <ChipList chips={FULL_CHIPS[id]} className={styles.chips} />
      </div>
    </div>
  );
};

export const CasesFull = () => {
  const { t } = useI18n();
  const { tab, panel, id } = useCaseTabs();
  return (
    <>
      <div className={styles.head}>
        <div className={styles.titles}>
          <div className="zt-entra--cortina">
            <CasesCategory />
          </div>
          <h1
            className={['zt-display-m zt-entra--cortina', styles.title].join(' ')}
            id="h-cases"
            tabIndex={-1}
          >
            {t('sections.cases')}
          </h1>
        </div>
        <div
          className={['zt-entra--sobe', styles.tabs].join(' ')}
          role="tablist"
          aria-label={t('cases.choose')}
        >
          {CASE_IDS.map((caseId, position) => (
            <button key={caseId} className={styles.tab} {...tab(position)}>
              <Icon name="case" />
              <span>{t(`cases.items.${caseId}.title`)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={['zt-entra--cortina', styles.plate].join(' ')} {...panel}>
        <Story key={`story-${id}`} id={id} />
        <Architecture key={`architecture-${id}`} id={id} />
      </div>
    </>
  );
};
