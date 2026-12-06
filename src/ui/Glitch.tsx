export const Glitch = ({
  text,
  className,
}: {
  readonly text: string;
  readonly className?: string;
}) => (
  <span className={['zt-glitch', className].filter(Boolean).join(' ')} data-texto={text}>
    {text}
  </span>
);
