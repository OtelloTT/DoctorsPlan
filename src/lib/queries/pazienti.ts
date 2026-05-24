import { ordinaPazientiPrincipali, isPazientePrincipale } from "@/lib/pazienti-principali";
import { supabase } from "@/lib/supabase";
import type { Paziente } from "@/types/paziente";

type PazienteRow = {
  id: number | string;
  nome: string;
  cognome: string;
  data_nascita?: string | null;
};

function mapPaziente(row: PazienteRow): Paziente {
  return {
    id: String(row.id),
    nome: row.nome,
    cognome: row.cognome,
    dataNascita: row.data_nascita ?? undefined,
  };
}

export async function getPazientiPerAppuntamento(): Promise<{
  data: Paziente[];
  error: string | null;
}> {
  const { data, error } = await supabase
    .from("pazienti")
    .select("id, nome, cognome, data_nascita")
    .in("nome", ["Paola", "Mario"]);

  if (error) {
    return { data: [], error: error.message };
  }

  const pazientiPrincipali = (data ?? [])
    .map(mapPaziente)
    .filter(isPazientePrincipale);

  return {
    data: ordinaPazientiPrincipali(pazientiPrincipali),
    error: null,
  };
}
