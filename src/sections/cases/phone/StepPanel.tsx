import { useI18n } from '@/i18n/I18nProvider';
import { PHONE_CHIPS, type CaseId, type PhoneStep } from '@/sections/cases/data';
import styles from '@/sections/cases/phone/CasesPhone.module.scss';
import { ChipList } from '@/ui/chips/ChipList';
import { Icon } from '@/ui/icon/Icon';

const FLOW = ['b0', 'b1', 'b2', 'b3', 'b4'] as const;
const QUALITY = ['qualityA', 'qualityB', 'qualityC'] as const;

interface StepProps {
  readonly id: CaseId;
}

const Problem = ({ id }: StepProps) => {
  const { t } = useI18n();
  return (
    <>
      <p className={styles.lead}>{t(`cases.items.${id}.phone.lead`)}</p>
      <p className={['zt-corpo', styles.body].join(' ')}>{t(`cases.items.${id}.phone.body`)}</p>
    </>
  );
};

const Flow = ({ id }: StepProps) => {
  const { t } = useI18n();
  return (
    <div className={styles.flow} role="img" aria-label={t(`cases.items.${id}.phone.diagram`)}>
      {FLOW.map((box) => (
        <div key={box} className={styles.flowRow}>
          <div className={styles.flowBox}>
            {t(`cases.items.${id}.phoneBoxes.${box}.title`)}
            <small>{t(`cases.items.${id}.phoneBoxes.${box}.sub`)}</small>
          </div>
          <i className={styles.arrow} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
};

const Quality = ({ id }: StepProps) => {
  const { t } = useI18n();
  return (
    <ul className={['zt-lista', styles.list].join(' ')}>
      {QUALITY.map((item) => (
        <li key={item}>{t(`cases.items.${id}.phone.${item}`)}</li>
      ))}
    </ul>
  );
};

const Result = ({ id }: StepProps) => {
  const { t } = useI18n();
  return (
    <div className={['zt-is-feito', styles.result].join(' ')}>
      <Icon name="concluido" />
      <p>{t(`cases.items.${id}.phone.result`)}</p>
    </div>
  );
};

const Stack = ({ id }: StepProps) => <ChipList chips={PHONE_CHIPS[id]} className={styles.chips} />;

const CONTENT = {
  problem: Problem,
  architecture: Flow,
  stack: Stack,
  quality: Quality,
  result: Result,
} as const;

export const StepPanel = ({ id, step }: StepProps & { readonly step: PhoneStep }) => {
  const { t } = useI18n();
  const Content = CONTENT[step];
  return (
    <div className={['zt-entra--cortina', styles.step].join(' ')}>
      <p className={['zt-overline', styles.stepTitle].join(' ')}>{t(`cases.labels.${step}`)}</p>
      <Content id={id} />
    </div>
  );
};
