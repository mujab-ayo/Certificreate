"use client";

import { useState } from "react";
import type { CertificateData } from "@/types/certificate";

type Status = "ready" | "rendering" | "failed";

export function DownloadPngButton({ data }: { data: CertificateData }) {
  const [status, setStatus] = useState<Status>("ready");
  const isRendering = status === "rendering";

  async function handleClick() {
    if (isRendering) return;
    setStatus("rendering");
    try {
      await downloadPng(data);
      setStatus("ready");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="grid gap-1.5">
      {/* `disabled` would drop keyboard focus while the PNG renders. */}
      <button
        type="button"
        onClick={handleClick}
        aria-disabled={isRendering}
        className="inline-flex h-(--control-height) cursor-pointer items-center justify-center gap-2.5 justify-self-start rounded-(--radius) border border-accent bg-accent px-4 font-medium text-accent-ink outline-hidden hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-disabled:cursor-wait aria-disabled:opacity-60 min-[60rem]:justify-self-end"
      >
        {isRendering && (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent [animation-duration:0.8s] motion-reduce:[animation-duration:3s]"
          />
        )}
        {isRendering ? "Rendering PNG" : "Download PNG"}
      </button>
      <p role="alert" className="text-sm empty:hidden">
        {status === "failed" && "Could not create the PNG. Please try again."}
      </p>
    </div>
  );
}

async function downloadPng(data: CertificateData) {
  const response = await fetch("/api/export/png", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`PNG export returned ${response.status}.`);

  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = "certificate.png";
  link.click();
  URL.revokeObjectURL(url);
}
