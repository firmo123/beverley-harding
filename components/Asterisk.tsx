interface AsteriskProps {
  className?: string;
  size?: number;
}

export default function Asterisk({
  className = "text-ink",
  size = 32,
}: AsteriskProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <polygon points="16,0 18.7,9.5 27.3,4.7 22.5,13.3 32,16 22.5,18.7 27.3,27.3 18.7,22.5 16,32 13.3,22.5 4.7,27.3 9.5,18.7 0,16 9.5,13.3 4.7,4.7 13.3,9.5" />
    </svg>
  );
}
