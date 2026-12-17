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
      width={28}
      height={28}
      className={className}
    />
  );
}

