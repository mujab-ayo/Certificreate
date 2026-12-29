import { formatDate } from "@/lib/format-date";
import type { CertificateData } from "@/types/certificate";
import { certificateFonts } from "./fonts";
import { LogoMark } from "./logo-mark";

interface BlackBorderProps {
  data: CertificateData;
  organization?: string;
}

export function BlackBorder({
  data,
  organization = "Traversy Media",
}: BlackBorderProps) {
  return (
    <div
      className={`${certificateFonts} relative h-[816px] w-[1056px] shrink-0 overflow-hidden bg-cert-paper text-center leading-none whitespace-nowrap text-cert-ink`}
    >
      <Frame />

      <p className="absolute inset-x-0 top-[147.3px] font-cert-display text-cert-headline [font-variant-ligatures:none]">
        Certificate
      </p>
      <p className="absolute inset-x-0 top-[260.3px] font-cert-display text-cert-subhead">
        of Completion
      </p>
      {/* Letter spacing trails the last letter; the matching indent recenters the line. */}
      <p className="absolute inset-x-0 top-[348.4px] indent-(--cert-tracking-intro) font-cert-body text-cert-intro tracking-cert-intro uppercase">
        This is to certify that
      </p>

      <p className="absolute inset-x-0 top-[446.1px] indent-(--cert-tracking-name) font-cert-label text-cert-name font-bold tracking-cert-name uppercase">
        {data.name}
      </p>
      <p className="absolute inset-x-0 top-[492.8px] font-cert-body text-cert-body font-light">
        Has completed the following {organization} course:
      </p>
      <p className="absolute inset-x-0 top-[542.8px] font-cert-body text-cert-body font-bold">
        {data.course}
      </p>

      <Signature
        value={data.instructor}
        caption="Instructor"
        className="left-[168px]"
      />
      <LogoMark className="absolute top-[590px] left-[468px] size-[120px]" />
      <Signature
        value={formatDate(data.date)}
        caption="Date"
        className="left-[682px]"
      />
    </div>
  );
}

function Signature({
  value,
  caption,
  className,
}: {
  value: string;
  caption: string;
  className: string;
}) {
  return (
    <div className={`absolute top-0 w-[208px] ${className}`}>
      <p className="absolute inset-x-0 top-[642.5px] indent-(--cert-tracking-signature) font-cert-label text-cert-signature tracking-cert-signature uppercase">
        {value}
      </p>
      <p className="absolute inset-x-0 top-[678.2px] indent-(--cert-tracking-caption) font-cert-body text-cert-caption font-light tracking-cert-caption">
        {caption}
      </p>
    </div>
  );
}

function Frame() {
  return (
    <svg
      viewBox="0 0 1056 816"
      className="absolute inset-0 size-full fill-none"
      aria-hidden="true"
    >
      <rect
        x="13"
        y="47"
        width="1030"
        height="722"
        strokeWidth="2.5"
        className="stroke-cert-frame"
      />
      <g className="stroke-cert-primary">
        <path
          strokeWidth="4.5"
          d="M59 62H997A33.5 33.5 0 0 0 1030.5 95.5V720.5A33.5 33.5 0 0 0 997 754H59A33.5 33.5 0 0 0 25.5 720.5V95.5A33.5 33.5 0 0 0 59 62Z"
        />
        <path d="M70.7 75H985.3A47 47 0 0 0 1017.5 107.2V708.8A47 47 0 0 0 985.3 741H70.7A47 47 0 0 0 38.5 708.8V107.2A47 47 0 0 0 70.7 75Z" />
      </g>
      <Rule x1={193} x2={864} y={473} />
      <Rule x1={168} x2={375} y={668.5} />
      <Rule x1={682} x2={890} y={668.5} />
    </svg>
  );
}

function Rule({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g className="fill-cert-rule stroke-cert-rule">
      <line x1={x1} x2={x2} y1={y} y2={y} strokeWidth="1.75" />
      <circle cx={x1} cy={y} r="2.75" stroke="none" />
      <circle cx={x2} cy={y} r="2.75" stroke="none" />
    </g>
  );
}
