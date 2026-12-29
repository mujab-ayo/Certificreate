import { Generator } from "@/components/generator/generator";

export default function Home() {
  return (
    <>
      <header className="border-b border-border px-6 py-4">
        <h1 className="text-lg font-semibold">Certificreate</h1>
      </header>
      <Generator />
    </>
  );
}
