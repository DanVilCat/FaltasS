export interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'cf-brand-mark' }: BrandMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/zazu-logo.jpg"
      alt=""
      aria-hidden="true"
      width={30}
      height={30}
      className={className}
    />
  );
}

