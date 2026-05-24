import { APPUNTAMENTI_SELECT } from "@/lib/appuntamenti-schema";
import { getPazientePrincipaleId } from "@/lib/pazienti-principali";
import { supabase } from "@/lib/supabase";
import type { Appuntamento, NuovoAppuntamentoInput, PazienteScheda } from "@/types/appuntamento";

type AppuntamentoRow = {
  id: number | string;
  data_ora: string;
  paziente_id: number;
  creato_il?: string | null;
  nome_visita?: string | null;
  nome_struttura?: string | null;
  indirizzo_struttura?: string | null;
  referti_necessari?: string | null;
  pazienti?:
    | { nome: string; cognome: string }
    | { nome: string; cognome: string }[]
    | null;
};

function unwrapRelation<T>(value: T | T[] | null | undefined): T | null {
  if (value == null) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function normalizzaAppuntamento(row: AppuntamentoRow): Appuntamento {
  return {
    id: String(row.id),
    paziente_id: row.paziente_id,
    data_ora: row.data_ora,
    creato_il: row.creato_il,
    nome_visita: row.nome_visita,
    nome_struttura: row.nome_struttura,
    indirizzo_struttura: row.indirizzo_struttura ?? null,
    referti_necessari: row.referti_necessari ?? null,
    pazienti: unwrapRelation(row.pazienti),
  };
}

export function getPazienteSchedaAppuntamento(
  appuntamento: Appuntamento
): PazienteScheda | null {
  return getPazientePrincipaleId(appuntamento.pazienti);
}

export function filtraPerPazienteScheda(
  appuntamenti: Appuntamento[],
  paziente: PazienteScheda
): Appuntamento[] {
  return appuntamenti.filter(
    (appuntamento) => getPazienteSchedaAppuntamento(appuntamento) === paziente
  );
}

export async function getProssimiAppuntamenti(): Promise<{
  data: Appuntamento[];
  error: string | null;
}> {
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from("appuntamenti")
    .select(APPUNTAMENTI_SELECT)
    .gte("data_ora", now)
    .order("data_ora", { ascending: true });

  if (error) {
    return { data: [], error: error.message };
  }

  return {
    data: (data ?? []).map((row) =>
      normalizzaAppuntamento(row as unknown as AppuntamentoRow)
    ),
    error: null,
  };
}

export async function createAppuntamento(
  input: NuovoAppuntamentoInput | Record<string, unknown>
): Promise<{ data: Appuntamento | null; error: string | null }> {
  const { data, error } = await supabase
    .from("appuntamenti")
    .insert(input)
    .select(APPUNTAMENTI_SELECT)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return {
    data: normalizzaAppuntamento(data as unknown as AppuntamentoRow),
    error: null,
  };
}

export async function deleteAppuntamento(
  id: string
): Promise<{ error: string | null }> {
  const { error } = await supabase.from("appuntamenti").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}

export async function updateAppuntamento(
  id: string,
  input: Record<string, unknown>
): Promise<{ data: Appuntamento | null; error: string | null }> {
  const { data, error } = await supabase
    .from("appuntamenti")
    .update(input)
    .eq("id", id)
    .select(APPUNTAMENTI_SELECT)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return {
    data: normalizzaAppuntamento(data as unknown as AppuntamentoRow),
    error: null,
  };
}

export async function getAppuntamentoById(
  id: string
): Promise<{ data: Appuntamento | null; error: string | null }> {
  const { data, error } = await supabase
    .from("appuntamenti")
    .select(APPUNTAMENTI_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return { data: null, error: error.message };
  }

  if (!data) {
    return { data: null, error: null };
  }

  return {
    data: normalizzaAppuntamento(data as unknown as AppuntamentoRow),
    error: null,
  };
}

export function descrizioneAppuntamento(appuntamento: Appuntamento): string {
  return (
    appuntamento.nome_visita?.trim() ||
    appuntamento.nome_struttura?.trim() ||
    appuntamento.indirizzo_struttura?.trim() ||
    "Appuntamento programmato"
  );
}
