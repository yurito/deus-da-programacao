import { useState, type ReactNode } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { DETAIL_KEYS, SIDE_CHIPS, type CaseId } from '@/sections/cases/data';
import styles from '@/sections/cases/side/CasesSide.module.scss';
import { SideDiagram } from '@/sections/cases/side/SideDiagram';
import { ChipList } from '@/ui/chips/ChipList';

interface MainProps {
  readonly id: CaseId;
  readonly titleClass: string;
  readonly children: ReactNode;
}

export const SideMain = ({ id, titleClass, children }: MainProps) => {
  const { t } = useI18n();
  return (
    <div className={['zt-entra--sobe', styles.main].join(' ')}>
      <p className="zt-rotulo">{t(`cases.items.${id}.client`)}</p>
      <h2 className={[titleClass, styles.heading].join(' ')}>{t(`cases.items.${id}.title`)}</h2>
      <SideDiagram caseId={id} />
      {children}
    </div>
  );
};

export const SideChips = ({ id }: { readonly id: CaseId }) => (
  <ChipList chips={SIDE_CHIPS[id]} className={styles.chips} />
);

export const DetailPanel = ({ id }: { readonly id: CaseId }) => {
  const { t } = useI18n();
  return (
    <aside className={['zt-entra--sobe', styles.details].join(' ')} aria-label={t('cases.details')}>
      <div className={styles.panel}>
        {DETAIL_KEYS.map((key) => (
          <div key={key} className={styles.entry}>
            <span className="zt-rotulo zt-cor-destaque">{t(`cases.labels.${key}`)}</span>
            <p className={['zt-legenda', styles.text].join(' ')}>
              {t(`cases.items.${id}.side.${key}`)}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
};

export const CaseAccordion = ({ id }: { readonly id: CaseId }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);
  return (
    <div className={styles.accordion}>
      {DETAIL_KEYS.map((key, position) => {
        const expanded = open === position;
        const panelId = `case-${id}-${key}`;
        return (
          <div key={key} className="zt-acordeao">
            <button
              type="button"
              className="zt-acordeao__cabeca"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => {
                setOpen(expanded ? -1 : position);
              }}
            >
              <span className="zt-acordeao__no" />
              {t(`cases.labels.${key}`)}
              <span className="zt-acordeao__sinal">
                {t(expanded ? 'cases.open' : 'cases.closed')}
              </span>
            </button>
            <div className="zt-acordeao__painel" id={panelId} role="region">
              <p className={['zt-legenda', styles.text].join(' ')}>
                {t(`cases.items.${id}.side.${key}`)}
              </p>
              {key === 'architecture' ?
                <SideChips id={id} />
              : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
