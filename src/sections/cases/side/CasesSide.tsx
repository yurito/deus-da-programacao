import { useI18n } from '@/i18n/I18nProvider';
import type { SideBand } from '@/layout/sideType';
import { CASE_IDS } from '@/sections/cases/data';
import styles from '@/sections/cases/side/CasesSide.module.scss';
import { CaseAccordion, DetailPanel, SideChips, SideMain } from '@/sections/cases/side/SideParts';
import { useCaseTabs } from '@/sections/cases/useCaseTabs';
import { useSelection } from '@/selection/SelectionProvider';
import { Icon } from '@/ui/icon/Icon';

const Heading = ({ withTag }: { readonly withTag: boolean }) => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--cortina', styles.category].join(' ')}>
      <h1
        className="zt-categoria zt-categoria--contorno zt-cor--dourado"
        id="h-cases"
        tabIndex={-1}
      >
        <Icon name="case" />
        {t('sections.cases')}
      </h1>
      {withTag ?
        <span className="zt-rotulo">{t('cases.tag')}</span>
      : null}
    </div>
  );
};

const Laptop = () => {
  const { t } = useI18n();
  const { tab, panel, id } = useCaseTabs();
  return (
    <>
      <div className={styles.top}>
        <Heading withTag />
        <div
          className={['zt-entra--cortina', styles.tabs].join(' ')}
          role="tablist"
          aria-label={t('cases.choose')}
        >
          {CASE_IDS.map((caseId, position) => (
            <button key={caseId} className="zt-tab" {...tab(position)}>
              {t(`cases.items.${caseId}.tab`)}
              <span className="zt-tab__no" />
            </button>
          ))}
        </div>
      </div>
      <div {...panel}>
        <SideMain key={`main-${id}`} id={id} titleClass="zt-titulo-3">
          <SideChips id={id} />
        </SideMain>
        <DetailPanel key={`detail-${id}`} id={id} />
      </div>
    </>
  );
};

const Tablet = () => {
  const { t } = useI18n();
  const { caseIndex, showCase } = useSelection();
  const id = CASE_IDS[caseIndex] ?? 'sre';
  return (
    <>
      <div className={styles.top}>
        <Heading withTag />
      </div>
      <nav
        className={['zt-entra--cortina', styles.master].join(' ')}
        aria-label={t('cases.choose')}
      >
        {CASE_IDS.map((caseId, position) => (
          <button
            key={caseId}
            type="button"
            aria-pressed={position === caseIndex}
            onClick={() => {
              showCase(position);
            }}
          >
            <span className="zt-rotulo">{t(`cases.items.${caseId}.client`)}</span>
            <b>{t(`cases.items.${caseId}.title`)}</b>
          </button>
        ))}
      </nav>
      <div aria-live="polite">
        <SideMain key={id} id={id} titleClass="zt-titulo-4">
          <CaseAccordion id={id} />
        </SideMain>
      </div>
    </>
  );
};

export const CasesSide = ({ band }: { readonly band: SideBand }) => (
  <div className={[styles.stage, styles[band]].join(' ')}>
    {band === 'laptop' ?
      <Laptop />
    : <Tablet />}
  </div>
);
