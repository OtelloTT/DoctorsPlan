import { supabase } from "@/lib/supabase";

export type Prestazione = {
  id: string;
  categoria: string | null;
};

type PrestazioneRow = {
  id: number | string;
  categoria: string | null;
};

function mapPrestazione(row: PrestazioneRow): Prestazione {
  return {
    id: String(row.id),
    categoria: row.categoria,
  };
}

export async function getPrestazioni(): Promise<{
  data: Prestazione[];
  error: string | null;
}> {
  const { data, error } = await supabase
    .from("prestazioni")
    .select("id, categoria")
    .order("categoria", { ascending: true });

  if (error) {
    return { data: [], error: error.message };
  }

  return {
    data: (data ?? []).map(mapPrestazione),
    error: null,
  };
}

export function etichettaPrestazione(
  prestazione: Pick<Prestazione, "id" | "categoria"> | { categoria: string | null }
): string {
  if ("id" in prestazione && prestazione.id) {
    return prestazione.categoria?.trim() || `Prestazione #${prestazione.id}`;
  }
  return prestazione.categoria?.trim() || "Prestazione";
}
