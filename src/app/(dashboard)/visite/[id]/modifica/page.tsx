import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/layout/back-link";
import { VisitaForm } from "@/components/visite/visita-form";
import { getAppuntamentiFormFields } from "@/lib/appuntamenti-schema";
import { etichettaPaziente } from "@/lib/pazienti-principali";
import { getAppuntamentoById } from "@/lib/queries/appuntamenti";
import { getPazientiPerAppuntamento } from "@/lib/queries/pazienti";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { data } = await getAppuntamentoById(id);

  return {
    title: data?.pazienti
      ? `Modifica · ${etichettaPaziente(data.pazienti)}`
      : "Modifica appuntamento",
  };
}

export const dynamic = "force-dynamic";

export default async function ModificaVisitaPage({ params }: Props) {
  const { id } = await params;
  const [
    { data: appuntamento, error: appuntamentoError },
    { data: pazienti, error: pazientiError },
    fields,
  ] = await Promise.all([
    getAppuntamentoById(id),
    getPazientiPerAppuntamento(),
    Promise.resolve(getAppuntamentiFormFields()),
  ]);

  if (appuntamentoError || !appuntamento) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <BackLink />
        <h1 className="mt-2 text-2xl font-bold text-text">Modifica appuntamento</h1>
        <p className="text-text-muted">
          Aggiorna i dati dell&apos;appuntamento selezionato
        </p>
      </div>

      {pazientiError && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Errore caricamento pazienti: {pazientiError}
        </p>
      )}

      <VisitaForm
        pazienti={pazienti}
        fields={fields}
        appuntamento={appuntamento}
      />
    </div>
  );
}
