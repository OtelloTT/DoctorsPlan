import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PazienteForm } from "@/components/pazienti/paziente-form";
import { mockPazienti } from "@/data/mock-visite";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const paziente = mockPazienti.find((p) => p.id === id);
  return {
    title: paziente
      ? `${paziente.cognome} ${paziente.nome}`
      : "Paziente",
  };
}

export default async function PazienteDettaglioPage({ params }: Props) {
  const { id } = await params;
  const paziente = mockPazienti.find((p) => p.id === id);

  if (!paziente) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/pazienti"
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          ← Torna ai pazienti
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-text">
          {paziente.cognome} {paziente.nome}
        </h1>
        <p className="text-text-muted">Modifica anagrafica paziente</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contatti</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="font-medium text-text">Email: </span>
            <span className="text-text-muted">{paziente.email ?? "—"}</span>
          </p>
          <p>
            <span className="font-medium text-text">Telefono: </span>
            <span className="text-text-muted">{paziente.telefono ?? "—"}</span>
          </p>
        </CardContent>
      </Card>

      <PazienteForm paziente={paziente} />
    </div>
  );
}
