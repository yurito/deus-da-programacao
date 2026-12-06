import { MAP, SECTIONS, type SectionId } from '@/navigation/map';
import { PHONE_MAP } from '@/ui/chrome/constants';
import styles from '@/ui/chrome/PhoneMap.module.scss';

const nodeStyle = (id: SectionId) => {
  const [x, y] = MAP[id].pos;
  return { left: PHONE_MAP.originX + x * PHONE_MAP.step, top: y * PHONE_MAP.step };
};

export const PhoneMap = ({ current }: { readonly current: SectionId }) => (
  <div className={styles.map} aria-hidden="true">
    {SECTIONS.map((id) => (
      <i
        key={id}
        className={[styles.node, id === current ? styles.on : ''].join(' ')}
        style={nodeStyle(id)}
      />
    ))}
  </div>
);
