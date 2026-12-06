import { useId } from 'react';

import { useI18n } from '@/i18n/I18nProvider';
import { SKILL_LAYERS } from '@/sections/about/data';
import styles from '@/sections/about/SkillTabs.module.scss';
import { SkillChips } from '@/sections/about/SkillChips';
import { useTabs } from '@/ui/tabs/useTabs';

export const SkillTabs = () => {
  const { t } = useI18n();
  const titleId = useId();
  const { index, tab, panel } = useTabs(SKILL_LAYERS.length);
  const layer = SKILL_LAYERS[index];
  return (
    <div className={['zt-entra--sobe', styles.skills].join(' ')}>
      <p className="zt-overline zt-cor-destaque" id={titleId}>
        {t('about.skills')}
      </p>
      <div className={styles.tabs} role="tablist" aria-labelledby={titleId}>
        {SKILL_LAYERS.map((item, position) => (
          <button key={item.id} className={styles.tab} {...tab(position)}>
            <i />
            {t(`about.layers.${item.id}`)}
          </button>
        ))}
      </div>
      <div {...panel}>
        {layer ?
          <SkillChips
            key={layer.id}
            layer={layer}
            className={styles.chips}
            chipClassName="zt-entra--tece-d"
          />
        : null}
      </div>
    </div>
  );
};
