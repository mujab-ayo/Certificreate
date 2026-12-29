import { CertificateRender } from "@/components/certificate/certificate-render";

/** Opened only by the exporter, which injects the certificate data. */
export default function RenderPage() {
  return <CertificateRender />;
}
