import { useNavigation } from '@/navigation/NavigationProvider';

export const Curtain = () => {
  const { curtain } = useNavigation().state;
  if (!curtain) return null;
  const classes = [
    'zt-cortina',
    `zt-cortina--${curtain.direction}`,
    `zt-cor--${curtain.color}`,
    `zt-cortina--${curtain.phase}`,
  ];
  return <div className={classes.join(' ')} aria-hidden="true" />;
};
