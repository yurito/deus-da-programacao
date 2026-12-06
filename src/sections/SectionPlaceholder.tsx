import { useI18n } from '@/i18n/I18nProvider';
import { useLayout } from '@/layout/LayoutProvider';
import type { SectionId } from '@/navigation/map';
import styles from '@/sections/SectionPlaceholder.module.scss';
import { EdgeTabs } from '@/ui/chrome/EdgeTabs';
import { MobileEdgeTabs } from '@/ui/chrome/MobileEdgeTabs';
import { MobileTopBar } from '@/ui/chrome/MobileTopBar';

const SectionEdges = ({ id }: { readonly id: SectionId }) => {
  const { band } = useLayout();
  if (band.id === 'full') return <EdgeTabs id={id} />;
  if (band.id !== 'phone') return null;
  return (
    <>
      <MobileTopBar id={id} />
      <MobileEdgeTabs id={id} />
    </>
  );
};

export const SectionPlaceholder = ({ id }: { readonly id: SectionId }) => {
  const { t } = useI18n();
  return (
    <>
      <div className={styles.body}>
        <h1 id={`h-${id}`} className={['zt-display-m', styles.title].join(' ')} tabIndex={-1}>
          {t(`sections.${id}`)}
        </h1>
      </div>
      <SectionEdges id={id} />
    </>
  );
};
