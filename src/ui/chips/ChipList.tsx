type ChipLayer = 'frontend' | 'backend' | 'ia' | 'cloud' | 'testes';

export type Chip = `${ChipLayer}:${string}`;

const SEPARATOR = ':';

const split = (chip: Chip) => {
  const at = chip.indexOf(SEPARATOR);
  return { layer: chip.slice(0, at), name: chip.slice(at + 1) };
};

interface ChipListProps {
  readonly chips: readonly Chip[];
  readonly className?: string;
}

export const ChipList = ({ chips, className }: ChipListProps) => (
  <div className={className}>
    {chips.map((chip) => {
      const { layer, name } = split(chip);
      return (
        <span key={chip} className={`zt-chip zt-chip--${layer}`}>
          {name}
        </span>
      );
    })}
  </div>
);
