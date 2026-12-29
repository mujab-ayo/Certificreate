import { BlackBorder } from "@/components/certificate/black-border";
import type { CertificateData } from "@/types/certificate";
import { DownloadPngButton } from "./download-png-button";

export function CertificatePreview({ data }: { data: CertificateData }) {
  return (
    <section
      aria-label="Certificate preview"
      className="flex flex-col gap-6 px-4 pt-6 pb-10 min-[60rem]:px-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-medium">Black Border</h2>
          <p className="text-sm text-muted">US Letter, landscape</p>
        </div>
        <DownloadPngButton data={data} />
      </div>
      <div className="grid flex-1 place-items-center">
        <div className="@container aspect-[11/8.5] w-full overflow-hidden shadow-certificate min-[60rem]:w-[min(100%,60rem,(100vh-14rem)*11/8.5)]">
          {/* tan(atan2()) turns the width ratio into the plain number scale needs. */}
          <div className="origin-top-left scale-[tan(atan2(100cqw,1056px))]">
            <BlackBorder data={data} />
          </div>
        </div>
      </div>
    </section>
  );
}
