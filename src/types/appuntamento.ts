import type { AppuntamentoInsert } from "@/types/database.types";
import type { PazientePrincipaleId } from "@/lib/constants";

export type Appuntamento = {
  id: string;
  paziente_id: number;
  data_ora: string;
  creato_il?: string | null;
  nome_visita?: string | null;
  nome_struttura?: string | null;
  indirizzo_struttura?: string | null;
  referti_necessari?: string | null;
  pazienti: {
    nome: string;
    cognome: string;
  } | null;
};

export type PazienteScheda = PazientePrincipaleId;

export type NuovoAppuntamentoInput = AppuntamentoInsert;
