export type StatoVisita =
  | "in_attesa"
  | "confermata"
  | "completata"
  | "annullata";

export type Visita = {
  id: string;
  pazienteId: string;
  pazienteNome: string;
  data: string;
  ora: string;
  tipo: string;
  stato: StatoVisita;
  note?: string;
};
