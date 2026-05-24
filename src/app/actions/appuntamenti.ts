"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  getAppuntamentiFormFields,
  parseAppuntamentoFormData,
} from "@/lib/appuntamenti-schema";
import { createAppuntamento, deleteAppuntamento, updateAppuntamento } from "@/lib/queries/appuntamenti";
import type { AppuntamentoInsert } from "@/types/database.types";

export type CreaAppuntamentoState = {
  error: string | null;
};

export type EliminaAppuntamentoResult = {
  error: string | null;
};

export type AggiornaAppuntamentoState = {
  error: string | null;
};

export async function creaAppuntamentoAction(
  _prevState: CreaAppuntamentoState,
  formData: FormData
): Promise<CreaAppuntamentoState> {
  const fields = getAppuntamentiFormFields();
  const { data, error: parseError } = parseAppuntamentoFormData(formData, fields);

  if (parseError) {
    return { error: parseError };
  }

  const { error } = await createAppuntamento(data as AppuntamentoInsert);

  if (error) {
    if (error.includes("row-level security")) {
      return {
        error:
          "Salvataggio non autorizzato: abilita le policy RLS INSERT su appuntamenti in Supabase.",
      };
    }
    return { error: `Impossibile salvare l'appuntamento: ${error}` };
  }

  revalidatePath("/");
  revalidatePath("/visite");
  redirect("/");
}

export async function eliminaAppuntamentoAction(
  id: string
): Promise<EliminaAppuntamentoResult> {
  const { error } = await deleteAppuntamento(id);

  if (error) {
    if (error.includes("row-level security")) {
      return {
        error:
          "Cancellazione non autorizzata: abilita le policy RLS DELETE su appuntamenti in Supabase.",
      };
    }
    return { error: `Impossibile cancellare l'appuntamento: ${error}` };
  }

  revalidatePath("/");
  revalidatePath("/visite");

  return { error: null };
}

export async function aggiornaAppuntamentoAction(
  id: string,
  _prevState: AggiornaAppuntamentoState,
  formData: FormData
): Promise<AggiornaAppuntamentoState> {
  const fields = getAppuntamentiFormFields();
  const { data, error: parseError } = parseAppuntamentoFormData(formData, fields, {
    includeEmptyOptional: true,
  });

  if (parseError) {
    return { error: parseError };
  }

  const { error } = await updateAppuntamento(id, data);

  if (error) {
    if (error.includes("row-level security")) {
      return {
        error:
          "Modifica non autorizzata: abilita le policy RLS UPDATE su appuntamenti in Supabase.",
      };
    }
    return { error: `Impossibile aggiornare l'appuntamento: ${error}` };
  }

  revalidatePath("/");
  revalidatePath("/visite");
  revalidatePath(`/visite/${id}`);
  revalidatePath(`/visite/${id}/modifica`);
  redirect("/");
}
