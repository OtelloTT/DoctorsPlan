import type { Metadata } from "next";
import { BackLink } from "@/components/layout/back-link";
import { VisitaForm } from "@/components/visite/visita-form";
import { getAppuntamentiFormFields } from "@/lib/appuntamenti-schema";
import { getPazientiPerAppuntamento } from "@/lib/queries/pazienti";

export const metadata: Metadata = {
  title: "Nuovo appuntamento",
};

export const dynamic = "force-dynamic";

export default async function NuovaVisitaPage() {
  const [{ data: pazienti, error: pazientiError }, fields] = await Promise.all([
    getPazientiPerAppuntamento(),
    Promise.resolve(getAppuntamentiFormFields()),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <BackLink />
        <h1 className="mt-2 text-2xl font-bold text-text">Nuovo appuntamento</h1>
        <p className="text-text-muted">
          Compila tutti i campi della tabella appuntamenti
        </p>
      </div>

      {pazientiError && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Errore caricamento pazienti: {pazientiError}
        </p>
      )}

      <VisitaForm pazienti={pazienti} fields={fields} />
    </div>
  );
}
