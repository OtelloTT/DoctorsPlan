import type { Paziente } from "@/types/paziente";
import type { Visita } from "@/types/visita";

export const mockPazienti: Paziente[] = [
  {
    id: "p1",
    nome: "Mario",
    cognome: "Rossi",
    email: "mario.rossi@email.it",
    telefono: "+39 333 1234567",
    dataNascita: "1985-03-15",
    codiceFiscale: "RSSMRA85C15H501Z",
  },
  {
    id: "p2",
    nome: "Laura",
    cognome: "Bianchi",
    email: "laura.bianchi@email.it",
    telefono: "+39 333 7654321",
    dataNascita: "1990-07-22",
  },
  {
    id: "p3",
    nome: "Giuseppe",
    cognome: "Verdi",
    telefono: "+39 333 9876543",
    dataNascita: "1978-11-08",
  },
];

const oggi = new Date().toISOString().split("T")[0];

export const mockVisite: Visita[] = [
  {
    id: "v1",
    pazienteId: "p1",
    pazienteNome: "Mario Rossi",
    data: oggi,
    ora: "09:00",
    tipo: "Visita generale",
    stato: "confermata",
    note: "Prima visita del paziente",
  },
  {
    id: "v2",
    pazienteId: "p2",
    pazienteNome: "Laura Bianchi",
    data: oggi,
    ora: "10:30",
    tipo: "Controllo",
    stato: "in_attesa",
  },
  {
    id: "v3",
    pazienteId: "p3",
    pazienteNome: "Giuseppe Verdi",
    data: "2026-05-25",
    ora: "14:00",
    tipo: "Specialistica",
    stato: "confermata",
  },
  {
    id: "v4",
    pazienteId: "p1",
    pazienteNome: "Mario Rossi",
    data: "2026-05-20",
    ora: "11:00",
    tipo: "Follow-up",
    stato: "completata",
    note: "Esami di routine completati",
  },
  {
    id: "v5",
    pazienteId: "p2",
    pazienteNome: "Laura Bianchi",
    data: "2026-05-18",
    ora: "16:00",
    tipo: "Urgenza",
    stato: "annullata",
    note: "Annullata dal paziente",
  },
];
