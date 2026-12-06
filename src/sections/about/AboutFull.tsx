import { useI18n } from '@/i18n/I18nProvider';
import styles from '@/sections/about/AboutFull.module.scss';
import { CERTIFICATIONS } from '@/sections/about/data';
import { SkillTabs } from '@/sections/about/SkillTabs';
import { Icon } from '@/ui/icon/Icon';

const Grid = () => {
  const { t } = useI18n();
  return (
    <div className={styles.grid}>
      <div className={['zt-entra--sobe', styles.lede].join(' ')}>
        <i className={['zt-entra--desdobra', styles.bar].join(' ')} aria-hidden="true" />
        <p className="zt-corpo-g">{t('about.lede')}</p>
        <p className="zt-corpo">{t('about.path')}</p>
      </div>
      <div className={['zt-entra--sobe', styles.block].join(' ')}>
        <p className="zt-overline zt-cor-destaque">{t('about.certifications')}</p>
        <ul className="zt-lista zt-corpo">
          {CERTIFICATIONS.map((item) => (
            <li key={item.provider}>{item.name}</li>
          ))}
        </ul>
      </div>
      <div className={['zt-entra--sobe', styles.ai].join(' ')}>
        <p className="zt-overline">{t('about.aiOverline')}</p>
        <p className="zt-titulo-4">{t('about.aiTitle')}</p>
        <p className="zt-corpo">{t('about.aiBody')}</p>
      </div>
    </div>
  );
};

export const AboutFull = () => {
  const { t } = useI18n();
  return (
    <div className={styles.about}>
      <div className={['zt-entra--cortina', styles.column].join(' ')} aria-hidden="true">
        <span className="zt-lateral">{t('sections.sobre')}</span>
      </div>
      <div className={styles.area}>
        <div className="zt-entra--sobe">
          <span className="zt-categoria zt-categoria--contorno">
            <Icon name="seta-direita" />
            {t('sections.sobre')}
          </span>
        </div>
        <h1
          className={['zt-titulo-1 zt-entra--sobe', styles.title].join(' ')}
          id="h-sobre"
          tabIndex={-1}
        >
          {t('about.title')}
        </h1>
        <Grid />
        <SkillTabs />
      </div>
    </div>
  );
};
