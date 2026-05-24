import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PazienteList } from "@/components/pazienti/paziente-list";
import { mockPazienti } from "@/data/mock-visite";

export const metadata: Metadata = {
  title: "Pazienti",
};

export default function PazientiPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Pazienti</h1>
          <p className="text-text-muted">Anagrafica pazienti</p>
        </div>
        <Link href="/pazienti/nuovo">
          <Button>Nuovo paziente</Button>
        </Link>
      </div>
      <PazienteList pazienti={mockPazienti} />
    </div>
  );
}
