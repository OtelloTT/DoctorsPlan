export type User = {
  id: string;
  email: string;
  nome: string;
  cognome: string;
  ruolo: "admin" | "medico" | "segretaria";
};

export type Session = {
  user: User;
  expiresAt: string;
};
