import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { VisitaList } from "@/components/visite/visita-list";
import { mockVisite } from "@/data/mock-visite";

export const metadata: Metadata = {
  title: "Visite",
};

export default function VisitePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Visite</h1>
          <p className="text-text-muted">Elenco di tutte le visite programmate</p>
        </div>
        <Link href="/visite/nuova">
          <Button>Nuova visita</Button>
        </Link>
      </div>
      <VisitaList visite={mockVisite} />
    </div>
  );
}
