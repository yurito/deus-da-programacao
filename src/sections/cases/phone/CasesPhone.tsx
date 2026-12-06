import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import { CASE_IDS, PHONE_STEPS } from '@/sections/cases/data';
import styles from '@/sections/cases/phone/CasesPhone.module.scss';
import { StepPanel } from '@/sections/cases/phone/StepPanel';
import { useCaseSteps } from '@/sections/cases/phone/useCaseSteps';
import { DownButton } from '@/ui/chrome/DownButton';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';
import { Icon } from '@/ui/icon/Icon';

type Steps = ReturnType<typeof useCaseSteps>;

const dotClass = (position: number, step: number) => {
  if (position < step) return 'zt-no--passado';
  return position === step ? ['zt-no--atual', styles.current].join(' ') : 'zt-no--apagado';
};

const Dots = ({ steps }: { readonly steps: Steps }) => {
  const { t } = useI18n();
  return (
    <div className={styles.dots} role="group" aria-label={t('cases.phone.steps')}>
      <i className="zt-barramento" aria-hidden="true" />
      <div className={styles.row}>
        {PHONE_STEPS.map((name, position) => (
          <button
            key={name}
            type="button"
            className={styles.dot}
            aria-label={t('cases.phone.stepLabel', { name: t(`cases.labels.${name}`) })}
            aria-current={position === steps.step ? 'step' : undefined}
            onClick={() => {
              steps.showStep(position);
            }}
          >
            <span className={['zt-no', dotClass(position, steps.step)].join(' ')} />
          </button>
        ))}
      </div>
    </div>
  );
};

const Picker = ({ steps }: { readonly steps: Steps }) => {
  const { t } = useI18n();
  return (
    <nav className={['zt-nav', styles.picker].join(' ')} aria-label={t('cases.phone.choose')}>
      {CASE_IDS.map((id, position) => (
        <button
          key={id}
          type="button"
          className="zt-tab"
          aria-selected={position === steps.caseIndex}
          onClick={() => {
            steps.pickCase(position);
          }}
        >
          {t(`cases.items.${id}.phone.tab`)}
          <span className="zt-tab__no" />
        </button>
      ))}
    </nav>
  );
};

const Actions = ({ steps }: { readonly steps: Steps }) => {
  const { t } = useI18n();
  return (
    <div className={styles.actions}>
      <button
        type="button"
        className="zt-btn zt-btn--secundario zt-btn--p"
        aria-disabled={steps.atStart}
        onClick={steps.back}
      >
        <Icon name="seta-esquerda" />
        {t('cases.phone.back')}
      </button>
      <button type="button" className="zt-btn zt-btn--p" onClick={steps.forward}>
        <span className="zt-btn__no" />
        {t(steps.nextKey)}
      </button>
    </div>
  );
};

export const CasesPhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  const steps = useCaseSteps();
  const id = CASE_IDS[steps.caseIndex] ?? 'sre';
  const step = PHONE_STEPS[steps.step] ?? 'problem';
  return (
    <div className={[styles.cases, compact ? styles.compact : ''].join(' ')}>
      <MobileTopBar id="cases" />
      <h1
        className={['zt-titulo-2 zt-entra--sobe', styles.title].join(' ')}
        id="h-cases"
        tabIndex={-1}
      >
        {t('cases.phone.title')}
      </h1>
      <Picker steps={steps} />
      <div className={styles.heading}>
        <p className="zt-overline">{t(`cases.items.${id}.client`)}</p>
        <h2 className="zt-titulo-3">{t(`cases.items.${id}.phone.title`)}</h2>
      </div>
      <Dots steps={steps} />
      <p className={['zt-rotulo', styles.stepName].join(' ')} aria-live="polite">
        {t('cases.phone.step', { name: t(`cases.labels.${step}`) })}
      </p>
      <div className={['zt-card zt-card--compacto', styles.panel].join(' ')}>
        <StepPanel key={`${id}-${step}`} id={id} step={step} />
      </div>
      <Actions steps={steps} />
      {compact ? null : <DownButton id="cases" />}
    </div>
  );
};
