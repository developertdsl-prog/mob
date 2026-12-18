type Props = { size?: number; className?: string; title?: string };

/** The Mob rings, drawn as SVG so it stays sharp at every size and takes currentColor. */
export function Logo({ size = 32, className, title = "Mob" }: Props) {
  return (
    <svg
      viewBox="0 0 76 52"
      width={size * (76 / 52)}
      height={size}
      fill="none"
      className={className}
      role="img"
      aria-label={title}
    >
      <circle cx="26" cy="26" r="22.65" stroke="currentColor" strokeWidth="6.7" />
      <circle cx="50" cy="26" r="22.65" stroke="currentColor" strokeWidth="6.7" />
    </svg>
  );
}
