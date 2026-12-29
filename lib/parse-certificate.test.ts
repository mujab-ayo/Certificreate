import { describe, expect, it } from "vitest";
import { MAX_FIELD_LENGTH, parseCertificate } from "@/lib/parse-certificate";

const valid = {
  name: "Amara Okafor",
  course: "Modern React",
  date: "2026-12-29",
  instructor: "Brad Traversy",
};

describe("parseCertificate", () => {
  it("keeps only the certificate fields", () => {
    expect(parseCertificate({ ...valid, extra: "ignored" })).toEqual(valid);
  });

  it("accepts empty fields", () => {
    const empty = { name: "", course: "", date: "", instructor: "" };
    expect(parseCertificate(empty)).toEqual(empty);
  });

  it.each([
    ["null", null],
    ["a string", "certificate"],
    ["a missing field", { ...valid, instructor: undefined }],
    ["a non-string field", { ...valid, name: 5 }],
    ["a date in another format", { ...valid, date: "tomorrow" }],
  ])("rejects %s", (_label, value) => {
    expect(parseCertificate(value)).toBeNull();
  });

  it.each(["name", "course", "instructor"])("limits the length of %s", (field) => {
    const longest = { ...valid, [field]: "a".repeat(MAX_FIELD_LENGTH) };
    const tooLong = { ...valid, [field]: "a".repeat(MAX_FIELD_LENGTH + 1) };
    expect(parseCertificate(longest)).toEqual(longest);
    expect(parseCertificate(tooLong)).toBeNull();
  });
});
