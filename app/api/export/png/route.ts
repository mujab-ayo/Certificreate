import { exportCertificate } from "@/lib/export-certificate";

export function POST(request: Request) {
  return exportCertificate(request, "png");
}
