import { useI18n } from '@/i18n/I18nProvider';
import { CERTIFICATIONS, SKILL_LAYERS } from '@/sections/about/data';
import styles from '@/sections/about/SidePanels.module.scss';
import { SkillChips } from '@/sections/about/SkillChips';

const AI_ITEMS = ['aiRules', 'aiMcp', 'aiRag', 'aiPrivacy'] as const;

export const AiPanel = () => {
  const { t } = useI18n();
  return (
    <div className={styles.panel}>
      <p className={['zt-titulo-4', styles.heading].join(' ')}>{t('about.side.aiTitle')}</p>
      <p className={['zt-corpo', styles.lead].join(' ')}>{t('about.side.aiLead')}</p>
      <ul className={['zt-lista zt-legenda', styles.points].join(' ')}>
        {AI_ITEMS.map((item) => (
          <li key={item}>{t(`about.side.${item}`)}</li>
        ))}
      </ul>
    </div>
  );
};

export const SkillsPanel = () => {
  const { t } = useI18n();
  return (
    <div className={styles.panel}>
      {SKILL_LAYERS.map((layer) => (
        <div key={layer.id} className={styles.layer}>
          <span className="zt-rotulo">{t(`about.layers.${layer.id}`)}</span>
          <SkillChips layer={layer} className={styles.chips} chipClassName={styles.chip} />
        </div>
      ))}
    </div>
  );
};

export const CertificationsPanel = () => {
  const { t } = useI18n();
  return (
    <div className={styles.panel}>
      <p className={['zt-titulo-4', styles.certTitle].join(' ')}>
        {t('about.side.certificationsTitle')}
      </p>
      <ul className={styles.certs}>
        {CERTIFICATIONS.map((item) => (
          <li key={item.provider} className={styles.cert}>
            <span className="zt-no zt-no--passado" />
            <span>
              <b className={styles.provider}>{item.provider}</b>
              <span className="zt-legenda">{item.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
