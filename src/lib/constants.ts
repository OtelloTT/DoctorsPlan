import type { StatoVisita } from "@/types/visita";

export const STATO_VISITA_LABELS: Record<StatoVisita, string> = {
  in_attesa: "In attesa",
  confermata: "Confermata",
  completata: "Completata",
  annullata: "Annullata",
};

export const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: "layout-dashboard" },
  { href: "/visite", label: "Visite", icon: "calendar-check" },
  { href: "/pazienti", label: "Pazienti", icon: "users" },
  { href: "/calendario", label: "Calendario", icon: "calendar" },
  { href: "/impostazioni", label: "Impostazioni", icon: "settings" },
] as const;

export const PAZIENTI_PRINCIPALI = [
  { id: "paola" as const, nome: "Paola", cognome: "Castellani" },
  { id: "mario" as const, nome: "Mario", cognome: "Broglio" },
] as const;

export type PazientePrincipaleId =
  (typeof PAZIENTI_PRINCIPALI)[number]["id"];

export const TIPI_VISITA = [
  "Visita generale",
  "Controllo",
  "Specialistica",
  "Follow-up",
  "Urgenza",
] as const;
