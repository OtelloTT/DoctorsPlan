import type { PazienteScheda } from "@/types/appuntamento";

/** Impostazioni grafiche condivise della dashboard mobile */
export const DASHBOARD_THEME = {
  shell:
    "mx-auto flex min-h-dvh max-w-lg flex-col bg-gradient-to-b from-blue-50 via-slate-50 to-slate-100",
  header: {
    wrapper: "safe-top px-5 pb-2 pt-6",
    brand: "text-sm font-semibold text-blue-600",
    title: "mt-1 text-3xl font-bold tracking-tight text-slate-900",
    date: "text-sm capitalize text-slate-500",
  },
  nuovoAppuntamento: {
    button:
      "inline-flex min-h-[3rem] w-1/2 flex-row items-center gap-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 px-3 py-2 text-white shadow-lg shadow-emerald-600/30 transition-transform active:scale-[0.98]",
    icon: "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/20 text-lg font-light",
    label: "text-sm font-bold leading-tight",
  },
  schede: {
    wrapper: "flex gap-2 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200",
    button:
      "flex-1 rounded-xl py-3.5 text-sm font-bold transition-all duration-200",
    buttonInactive: "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
  },
  appuntamenti: {
    sectionTitle: "text-xs font-bold uppercase tracking-widest text-slate-500",
    badge: "rounded-full px-2.5 py-0.5 text-xs font-bold text-white shadow-sm",
    card: "flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md active:scale-[0.99]",
    dateBox:
      "flex w-16 shrink-0 flex-col items-center justify-center rounded-xl py-2 text-center",
    dateLabel: "w-full text-center text-[10px] font-bold uppercase tracking-wide",
    timeLabel: "w-full text-center text-xl font-bold",
    daysLabel:
      "w-full text-center text-[10px] font-semibold uppercase opacity-80",
    patientName: "truncate text-base font-bold text-slate-900",
    visitName: "mt-0.5 truncate text-sm text-slate-500",
    location: "mt-1 truncate text-xs text-slate-400",
    empty:
      "rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-14 text-center shadow-sm",
    skeleton:
      "h-24 animate-pulse rounded-2xl bg-white/80 shadow-sm ring-1 ring-slate-200",
    error:
      "mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
  },
} as const;

export const DASHBOARD_SCHEDE_PAZIENTI: {
  id: PazienteScheda;
  label: string;
  activeClass: string;
  badgeClass: string;
  dateBoxClass: string;
}[] = [
  {
    id: "paola",
    label: "Paola",
    activeClass:
      "bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-md shadow-fuchsia-500/30 ring-2 ring-fuchsia-400 ring-offset-1",
    badgeClass: "bg-gradient-to-r from-fuchsia-500 to-pink-600",
    dateBoxClass: "bg-fuchsia-50 text-fuchsia-700",
  },
  {
    id: "mario",
    label: "Mario",
    activeClass:
      "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md shadow-blue-500/30 ring-2 ring-blue-400 ring-offset-1",
    badgeClass: "bg-gradient-to-r from-blue-500 to-blue-700",
    dateBoxClass: "bg-blue-50 text-blue-700",
  },
];

export function getDashboardScheda(paziente: PazienteScheda) {
  return DASHBOARD_SCHEDE_PAZIENTI.find((scheda) => scheda.id === paziente)!;
}
