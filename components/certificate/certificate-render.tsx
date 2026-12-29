"use client";

import { useSyncExternalStore } from "react";
import type { CertificateData } from "@/types/certificate";
import { BlackBorder } from "./black-border";

declare global {
  interface Window {
    /** Set by the server-side renderer before the page loads. */
    certificateData?: CertificateData;
  }
}

const subscribe = () => () => {};
const getData = () => window.certificateData;
const getServerData = () => undefined;

export function CertificateRender() {
  const data = useSyncExternalStore(subscribe, getData, getServerData);
  if (!data) return null;

  return (
    <div data-certificate className="w-[1056px]">
      <BlackBorder data={data} />
    </div>
  );
}
