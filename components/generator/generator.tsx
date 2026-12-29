"use client";

import { useState, useSyncExternalStore, type ComponentProps } from "react";
import { toIsoDate } from "@/lib/iso-date";
import { MAX_FIELD_LENGTH } from "@/lib/parse-certificate";
import type { CertificateData } from "@/types/certificate";
import { CertificatePreview } from "./certificate-preview";

const DEFAULT_INSTRUCTOR = "Brad Traversy";

const subscribe = () => () => {};
const getToday = () => toIsoDate(new Date());
const getServerToday = () => "";

export function Generator() {
  // Prerendered HTML cannot contain the current date, so the browser supplies it.
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const [edits, setEdits] = useState<Partial<CertificateData>>({});
  const data: CertificateData = {
    name: "",
    course: "",
    date: today,
    instructor: DEFAULT_INSTRUCTOR,
    ...edits,
  };

  function bind(field: keyof CertificateData) {
    return {
      name: field,
      value: data[field],
      onChange: (event: { target: { value: string } }) => {
        const { value } = event.target;
        setEdits((previous) => ({ ...previous, [field]: value }));
      },
    };
  }

  return (
    <main className="grid flex-1 grid-cols-[minmax(0,1fr)] content-start min-[60rem]:grid-cols-[var(--form-width)_minmax(0,1fr)] min-[60rem]:content-stretch">
      <form className="flex flex-col gap-6 border-b border-border bg-surface p-6 min-[60rem]:border-r min-[60rem]:border-b-0">
        <Field
          label="Recipient name"
          placeholder="Student name"
          maxLength={MAX_FIELD_LENGTH}
          {...bind("name")}
        />
        <Field
          label="Course or achievement"
          placeholder="Course title"
          maxLength={MAX_FIELD_LENGTH}
          {...bind("course")}
        />
        <Field label="Date" type="date" max="9999-12-31" {...bind("date")} />
        <Field
          label="Instructor"
          maxLength={MAX_FIELD_LENGTH}
          {...bind("instructor")}
        />
      </form>
      <CertificatePreview data={data} />
    </main>
  );
}

function Field({ label, ...input }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      {label}
      <input
        autoComplete="off"
        className="h-(--control-height) w-full rounded-(--radius) border border-border-strong bg-background px-2.5 text-base font-normal outline-hidden placeholder:text-faint focus:border-accent focus:ring-4 focus:ring-accent-soft"
        {...input}
      />
    </label>
  );
}
