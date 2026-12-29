"use client";

import { useState } from "react";
import type { CertificateData } from "@/types/certificate";

type Format = "pdf" | "png";

export function DownloadButtons({ data }: { data: CertificateData }) {
  const [rendering, setRendering] = useState<Format | null>(null);
  const [failed, setFailed] = useState<Format | null>(null);

  async function handleDownload(format: Format) {
    if (rendering) return;
    setFailed(null);
    setRendering(format);
    try {
      await download(data, format);
    } catch {
      setFailed(format);
    } finally {
      setRendering(null);
    }
  }

  return (
    <div className="grid gap-1.5">
      <div className="flex flex-wrap gap-2.5 min-[60rem]:justify-end">
        <DownloadButton
          format="pdf"
          rendering={rendering}
          onDownload={handleDownload}
          className="border-border-strong hover:bg-surface-raised"
        />
        <DownloadButton
          format="png"
          rendering={rendering}
          onDownload={handleDownload}
          className="border-accent bg-accent text-accent-ink hover:bg-accent-hover"
        />
      </div>
      <p role="alert" className="text-sm empty:hidden min-[60rem]:text-right">
        {failed &&
          `Could not create the ${failed.toUpperCase()}. Please try again.`}
      </p>
    </div>
  );
}

function DownloadButton({
  format,
  rendering,
  onDownload,
  className,
}: {
  format: Format;
  rendering: Format | null;
  onDownload: (format: Format) => void;
  className: string;
}) {
  const isActive = rendering === format;

  // `disabled` would drop keyboard focus while the file renders.
  return (
    <button
      type="button"
      onClick={() => onDownload(format)}
      aria-disabled={rendering !== null}
      className={`inline-flex h-(--control-height) cursor-pointer items-center justify-center gap-2.5 rounded-(--radius) border px-4 font-medium outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-disabled:cursor-wait aria-disabled:opacity-60 ${className}`}
    >
      {isActive && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent [animation-duration:0.8s] motion-reduce:[animation-duration:3s]"
        />
      )}
      {isActive ? "Rendering" : "Download"} {format.toUpperCase()}
    </button>
  );
}

async function download(data: CertificateData, format: Format) {
  const response = await fetch(`/api/export/${format}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Export returned ${response.status}.`);

  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = `certificate.${format}`;
  link.click();
  URL.revokeObjectURL(url);
}
