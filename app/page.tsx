import { BlackBorder } from "@/components/certificate/black-border";
import type { CertificateData } from "@/types/certificate";

const placeholder: CertificateData = {
  name: "Student Name",
  course: "Coding With AI: Planning To Production",
  date: "2026-07-13",
  instructor: "Brad Traversy",
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-6">
      <h1 className="text-lg font-semibold">Certificreate</h1>
      <div className="overflow-x-auto">
        <div className="mx-auto w-fit">
          <BlackBorder data={placeholder} />
        </div>
      </div>
    </main>
  );
}
