export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="56"
        strokeWidth="4.5"
        className="fill-none stroke-cert-secondary"
      />
      <g className="fill-cert-primary">
        <circle cx="45.8" cy="41" r="5.5" />
        <circle cx="60" cy="41" r="5.5" />
        <circle cx="74.2" cy="41" r="5.5" />
        <circle cx="60" cy="84" r="5.5" />
      </g>
      <g className="fill-cert-secondary">
        <circle cx="60" cy="55.3" r="5.5" />
        <circle cx="60" cy="69.6" r="5.5" />
      </g>
    </svg>
  );
}
