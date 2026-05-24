export type PazienteFormData = {
  nome: string;
  cognome: string;
  email?: string;
  telefono?: string;
  dataNascita?: string;
  codiceFiscale?: string;
};

export function validatePazienteForm(data: PazienteFormData): string[] {
  const errors: string[] = [];

  if (!data.nome?.trim()) {
    errors.push("Il nome è obbligatorio");
  }
  if (!data.cognome?.trim()) {
    errors.push("Il cognome è obbligatorio");
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Email non valida");
  }

  return errors;
}
