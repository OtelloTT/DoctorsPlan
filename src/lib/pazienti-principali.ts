import { PAZIENTI_PRINCIPALI, type PazientePrincipaleId } from "@/lib/constants";
import type { Paziente } from "@/types/paziente";

export function etichettaPaziente(paziente: {
  nome: string;
  cognome: string;
}): string {
  return `${paziente.nome} ${paziente.cognome}`.trim();
}

export function isPazientePrincipale(paziente: {
  nome: string;
  cognome: string;
}): boolean {
  return PAZIENTI_PRINCIPALI.some(
    (p) =>
      p.nome.toLowerCase() === paziente.nome.toLowerCase() &&
      p.cognome.toLowerCase() === paziente.cognome.toLowerCase()
  );
}

export function getPazientePrincipaleId(paziente: {
  nome: string;
  cognome: string;
} | null): PazientePrincipaleId | null {
  if (!paziente) return null;

  const match = PAZIENTI_PRINCIPALI.find(
    (p) =>
      p.nome.toLowerCase() === paziente.nome.toLowerCase() &&
      p.cognome.toLowerCase() === paziente.cognome.toLowerCase()
  );

  return match?.id ?? null;
}

export function ordinaPazientiPrincipali(pazienti: Paziente[]): Paziente[] {
  return PAZIENTI_PRINCIPALI.map((principale) =>
    pazienti.find(
      (p) =>
        p.nome.toLowerCase() === principale.nome.toLowerCase() &&
        p.cognome.toLowerCase() === principale.cognome.toLowerCase()
    )
  ).filter((p): p is Paziente => p != null);
}
