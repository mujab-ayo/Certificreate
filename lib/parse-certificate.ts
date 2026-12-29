import type { CertificateData } from "@/types/certificate";

/** Applies to the name, course, and instructor. */
export const MAX_FIELD_LENGTH = 100;

/** Returns null when an untrusted value is not valid certificate data. */
export function parseCertificate(value: unknown): CertificateData | null {
  if (typeof value !== "object" || value === null) return null;

  const { name, course, date, instructor } = value as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    typeof course !== "string" ||
    typeof date !== "string" ||
    typeof instructor !== "string" ||
    !/^(\d{4}-\d{2}-\d{2})?$/.test(date)
  ) {
    return null;
  }

  if ([name, course, instructor].some((text) => text.length > MAX_FIELD_LENGTH)) {
    return null;
  }

  return { name, course, date, instructor };
}
