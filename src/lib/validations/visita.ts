import type { StatoVisita } from "@/types/visita";

export type VisitaFormData = {
  pazienteId: string;
  data: string;
  ora: string;
  tipo: string;
  stato: StatoVisita;
  note?: string;
};

export function validateVisitaForm(data: VisitaFormData): string[] {
  const errors: string[] = [];

  if (!data.pazienteId?.trim()) {
    errors.push("Seleziona un paziente");
  }
  if (!data.data?.trim()) {
    errors.push("La data è obbligatoria");
  }
  if (!data.ora?.trim()) {
    errors.push("L'ora è obbligatoria");
  }
  if (!data.tipo?.trim()) {
    errors.push("Il tipo di visita è obbligatorio");
  }

  return errors;
}
