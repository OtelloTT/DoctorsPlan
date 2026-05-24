"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  aggiornaAppuntamentoAction,
  creaAppuntamentoAction,
  type AggiornaAppuntamentoState,
  type CreaAppuntamentoState,
} from "@/app/actions/appuntamenti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { etichettaPaziente } from "@/lib/pazienti-principali";
import { MapsDirectionsButton } from "@/components/visite/maps-directions-button";
import type { AppuntamentoFormField } from "@/lib/appuntamenti-schema";
import { toDatetimeLocalValue } from "@/lib/utils";
import type { Appuntamento } from "@/types/appuntamento";
import type { Paziente } from "@/types/paziente";

type VisitaFormProps = {
  pazienti: Paziente[];
  fields: AppuntamentoFormField[];
  appuntamento?: Appuntamento;
};

const initialCreateState: CreaAppuntamentoState = { error: null };
const initialUpdateState: AggiornaAppuntamentoState = { error: null };

const selectClassName =
  "flex h-11 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500";

const textareaClassName =
  "flex min-h-[6rem] w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500";

function fieldDomId(column: string): string {
  return column.replace(/\s+/g, "-");
}

function getDefaultValue(
  field: AppuntamentoFormField,
  appuntamento?: Appuntamento
): string {
  if (!appuntamento) return "";

  switch (field.column) {
    case "paziente_id":
      return String(appuntamento.paziente_id);
    case "data_ora":
      return toDatetimeLocalValue(appuntamento.data_ora);
    case "nome_visita":
      return appuntamento.nome_visita ?? "";
    case "nome_struttura":
      return appuntamento.nome_struttura ?? "";
    case "indirizzo_struttura":
      return appuntamento.indirizzo_struttura ?? "";
    case "referti_necessari":
      return appuntamento.referti_necessari ?? "";
    default:
      return "";
  }
}

function renderField(
  field: AppuntamentoFormField,
  pazienti: Paziente[],
  pending: boolean,
  appuntamento?: Appuntamento
) {
  const domId = fieldDomId(field.column);
  const defaultValue = getDefaultValue(field, appuntamento);
  const commonProps = {
    id: domId,
    name: field.column,
    required: field.required,
    disabled: pending,
    defaultValue,
  };

  switch (field.type) {
    case "paziente":
      return (
        <select
          {...commonProps}
          className={selectClassName}
          disabled={pending || pazienti.length === 0}
        >
          <option value="">
            {pazienti.length === 0
              ? "Paola Castellani e Mario Broglio non trovati"
              : "Seleziona paziente"}
          </option>
          {pazienti.map((paziente) => (
            <option key={paziente.id} value={String(paziente.id)}>
              {etichettaPaziente(paziente)}
            </option>
          ))}
        </select>
      );

    case "datetime":
      return (
        <Input
          {...commonProps}
          type="datetime-local"
          min={appuntamento ? undefined : new Date().toISOString().slice(0, 16)}
        />
      );

    case "textarea":
      return (
        <textarea
          {...commonProps}
          rows={4}
          className={textareaClassName}
          placeholder={`Inserisci ${field.label.toLowerCase()}...`}
        />
      );

    default:
      return (
        <Input
          {...commonProps}
          type="text"
          placeholder={`Inserisci ${field.label.toLowerCase()}...`}
        />
      );
  }
}

export function VisitaForm({ pazienti, fields, appuntamento }: VisitaFormProps) {
  const isEdit = Boolean(appuntamento);
  const [createState, createAction, createPending] = useActionState(
    creaAppuntamentoAction,
    initialCreateState
  );
  const boundUpdateAction = appuntamento
    ? aggiornaAppuntamentoAction.bind(null, appuntamento.id)
    : async (prevState: AggiornaAppuntamentoState) => prevState;

  const [updateState, updateAction, updatePending] = useActionState(
    boundUpdateAction,
    initialUpdateState
  );

  const state = isEdit ? updateState : createState;
  const formAction = isEdit ? updateAction : createAction;
  const pending = isEdit ? updatePending : createPending;
  const richiedePaziente = fields.some((field) => field.column === "paziente_id");

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isEdit ? "Modifica appuntamento" : "Nuovo appuntamento"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-5">
          {fields.map((field) => (
            <div key={field.column} className="space-y-2">
              <div className="flex items-center gap-2">
                <label
                  htmlFor={fieldDomId(field.column)}
                  className="text-sm font-medium text-text"
                >
                  {field.label}
                  {field.required ? " *" : ""}
                </label>
                {field.column === "indirizzo_struttura" && (
                  <MapsDirectionsButton
                    getDestinazione={() =>
                      (
                        document.getElementById(
                          fieldDomId("indirizzo_struttura")
                        ) as HTMLInputElement | null
                      )?.value ?? ""
                    }
                    className="h-8 w-8 text-sm"
                  />
                )}
              </div>
              {renderField(field, pazienti, pending, appuntamento)}
            </div>
          ))}

          {!isEdit && (
            <p className="text-xs text-text-muted">
              I campi automatici <code>id</code> e <code>creato_il</code> vengono
              generati da Supabase al salvataggio.
            </p>
          )}

          {state.error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {state.error}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <Button
              type="submit"
              disabled={
                pending ||
                fields.length === 0 ||
                (richiedePaziente && pazienti.length === 0)
              }
            >
              {pending
                ? "Salvataggio..."
                : isEdit
                  ? "Salva modifiche"
                  : "Crea appuntamento"}
            </Button>
            <Link href="/">
              <Button type="button" variant="secondary" disabled={pending}>
                Annulla
              </Button>
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
