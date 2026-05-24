export type AppuntamentoFieldType =
  | "paziente"
  | "datetime"
  | "text"
  | "textarea"
  | "number"
  | "boolean";

export type AppuntamentoFormField = {
  column: string;
  label: string;
  type: AppuntamentoFieldType;
  required?: boolean;
};

/** Colonne automatiche, non mostrate nel form di creazione */
export const APPUNTAMENTI_AUTO_COLUMNS = new Set(["id", "creato_il"]);

/** Query select con join paziente */
export const APPUNTAMENTI_SELECT = `
  id,
  paziente_id,
  data_ora,
  creato_il,
  nome_visita,
  nome_struttura,
  indirizzo_struttura,
  referti_necessari,
  pazienti (nome, cognome)
`;

/** Campi compilabili nel form, allineati allo schema Supabase */
export const APPUNTAMENTI_FORM_FIELDS: AppuntamentoFormField[] = [
  { column: "paziente_id", label: "Paziente", type: "paziente", required: true },
  { column: "data_ora", label: "Data e ora", type: "datetime", required: true },
  { column: "nome_visita", label: "Nome visita", type: "text" },
  { column: "nome_struttura", label: "Nome struttura", type: "text" },
  {
    column: "indirizzo_struttura",
    label: "Indirizzo struttura",
    type: "text",
  },
  {
    column: "referti_necessari",
    label: "Referti necessari",
    type: "textarea",
  },
];

export function getAppuntamentiFormFields(): AppuntamentoFormField[] {
  return APPUNTAMENTI_FORM_FIELDS;
}

export function parseAppuntamentoFormData(
  formData: FormData,
  fields: AppuntamentoFormField[] = APPUNTAMENTI_FORM_FIELDS,
  options?: { includeEmptyOptional?: boolean }
): { data: Record<string, unknown>; error: string | null } {
  const payload: Record<string, unknown> = {};

  for (const field of fields) {
    const raw = formData.get(field.column);

    if (field.type === "boolean") {
      payload[field.column] = raw === "on" || raw === "true";
      continue;
    }

    const value = String(raw ?? "").trim();

    if (field.required && !value) {
      return { data: {}, error: `Compila il campo "${field.label}".` };
    }

    if (!value) {
      if (options?.includeEmptyOptional && !field.required) {
        payload[field.column] = null;
      }
      continue;
    }

    switch (field.type) {
      case "paziente":
      case "number":
        payload[field.column] = Number(value);
        break;
      case "datetime":
        payload[field.column] = new Date(value).toISOString();
        break;
      default:
        payload[field.column] = value;
    }
  }

  return { data: payload, error: null };
}

export function labelColonnaAppuntamento(column: string): string {
  const field = APPUNTAMENTI_FORM_FIELDS.find((item) => item.column === column);
  if (field) return field.label;

  return column
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
