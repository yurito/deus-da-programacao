import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import styles from '@/sections/about/AboutPhone.module.scss';
import { PhoneAi, PhoneCertifications, PhoneSeal } from '@/sections/about/PhonePanels';
import panelStyles from '@/sections/about/PhonePanels.module.scss';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';
import { useNeighborLinks } from '@/ui/chrome/useNeighborLinks';
import { Icon } from '@/ui/icon/Icon';
import { useTabs } from '@/ui/tabs/useTabs';

const TABS = [
  { label: 'tabCertifications', Panel: PhoneCertifications },
  { label: 'tabAi', Panel: PhoneAi },
  { label: 'tabSeal', Panel: PhoneSeal },
] as const;

const BACK = ['esquerda'] as const;

const Strip = () => {
  const { t } = useI18n();
  return (
    <div className={styles.strip}>
      {useNeighborLinks('sobre', BACK).map((link) => (
        <button
          key={link.direction}
          type="button"
          className={styles.back}
          aria-label={t('about.phone.back', {
            name: link.name,
            direction: t(`directions.${link.direction}`),
          })}
          onClick={link.open}
        >
          <Icon name="seta-esquerda" />
          <span>{link.name}</span>
        </button>
      ))}
      <p className={['zt-lateral zt-entra--sobe', styles.lateral].join(' ')} aria-hidden="true">
        {t('sections.sobre')}
      </p>
    </div>
  );
};

const Details = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  const { index, tab, panel } = useTabs(TABS.length);
  const Panel = TABS[index]?.Panel ?? PhoneCertifications;
  return (
    <>
      <div
        className={['zt-nav zt-entra--sobe', styles.tabs].join(' ')}
        role="tablist"
        aria-label={t('about.phone.tabs')}
      >
        {TABS.map((item, position) => (
          <button key={item.label} className="zt-tab" {...tab(position)}>
            {t(`about.phone.${item.label}`)}
            <span className="zt-tab__no" />
          </button>
        ))}
      </div>
      <div className={compact ? panelStyles.compact : undefined} {...panel}>
        <Panel key={index} />
      </div>
    </>
  );
};

export const AboutPhone = () => {
  const { t } = useI18n();
  const { compact } = useLayout();
  return (
    <div className={[styles.about, compact ? styles.compact : ''].join(' ')}>
      <Strip />
      <MobileTopBar id="sobre" className={styles.top} />
      <div className={styles.content}>
        <div className={styles.heading}>
          <i className={['zt-entra--desdobra', styles.bar].join(' ')} aria-hidden="true" />
          <h1
            className={['zt-titulo-2 zt-entra--sobe', styles.title].join(' ')}
            id="h-sobre"
            tabIndex={-1}
          >
            {t('about.phone.titleStart')}{' '}
            <span className="zt-cor-destaque-display">{t('about.phone.titleMark')}</span>
          </h1>
        </div>
        <p className={['zt-corpo zt-entra--sobe', styles.body].join(' ')}>
          {t('about.phone.body')}
        </p>
        <Details />
      </div>
    </div>
  );
};
