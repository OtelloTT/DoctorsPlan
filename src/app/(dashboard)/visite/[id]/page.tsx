import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/layout/back-link";
import { MapsDirectionsButton } from "@/components/visite/maps-directions-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { labelColonnaAppuntamento } from "@/lib/appuntamenti-schema";
import { etichettaPaziente } from "@/lib/pazienti-principali";
import { getAppuntamentoById } from "@/lib/queries/appuntamenti";

type Props = {
  params: Promise<{ id: string }>;
};

function formatFieldValue(key: string, value: unknown): string {
  if (value == null || value === "") return "—";
  if (key === "data_ora" || key === "creato_il") {
    return new Date(String(value)).toLocaleString("it-IT");
  }
  return String(value);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { data } = await getAppuntamentoById(id);

  return {
    title: data?.pazienti
      ? `Appuntamento · ${etichettaPaziente(data.pazienti)}`
      : "Appuntamento",
  };
}

export default async function VisitaDettaglioPage({ params }: Props) {
  const { id } = await params;
  const { data, error } = await getAppuntamentoById(id);

  if (error || !data) {
    notFound();
  }

  const dettagli: {
    key: string;
    label: string;
    value: string;
  }[] = [
    { key: "paziente", label: "Paziente", value: data.pazienti ? etichettaPaziente(data.pazienti) : "—" },
    { key: "data_ora", label: "Data e ora", value: formatFieldValue("data_ora", data.data_ora) },
    { key: "nome_visita", label: "Nome visita", value: data.nome_visita ?? "—" },
    { key: "nome_struttura", label: "Nome struttura", value: data.nome_struttura ?? "—" },
    {
      key: "indirizzo_struttura",
      label: labelColonnaAppuntamento("indirizzo_struttura"),
      value: data.indirizzo_struttura ?? "—",
    },
    {
      key: "referti_necessari",
      label: labelColonnaAppuntamento("referti_necessari"),
      value: data.referti_necessari ?? "—",
    },
    { key: "creato_il", label: "Creato il", value: formatFieldValue("creato_il", data.creato_il) },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <BackLink />
        <h1 className="mt-2 text-2xl font-bold text-text">
          {data.nome_visita?.trim() ||
            (data.pazienti ? etichettaPaziente(data.pazienti) : "Appuntamento")}
        </h1>
        <p className="text-text-muted">
          {new Date(data.data_ora).toLocaleString("it-IT")}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dettagli appuntamento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {dettagli.map((item) => (
            <div key={item.key} className="flex items-start gap-2">
              <p className="min-w-0 flex-1">
                <span className="font-medium text-text">{item.label}: </span>
                <span className="text-text-muted">{item.value}</span>
              </p>
              {item.key === "indirizzo_struttura" && (
                <MapsDirectionsButton
                  destinazione={data.indirizzo_struttura}
                  className="h-8 w-8 text-sm"
                />
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
