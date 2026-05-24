"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PAZIENTI_PRINCIPALI } from "@/lib/constants";
import { etichettaPaziente } from "@/lib/pazienti-principali";
import { filtraPerPazienteScheda, descrizioneAppuntamento } from "@/lib/queries/appuntamenti";
import { cn, formatDate } from "@/lib/utils";
import {
  DASHBOARD_SCHEDE_PAZIENTI,
  DASHBOARD_THEME,
  getDashboardScheda,
} from "@/lib/dashboard-theme";
import type { Appuntamento, PazienteScheda } from "@/types/appuntamento";

type DashboardClientProps = {
  appuntamenti: Appuntamento[];
  fetchError: string | null;
};

const { header, nuovoAppuntamento, schede, appuntamenti: appTheme } =
  DASHBOARD_THEME;

function formatOra(dataOra: string): string {
  return new Date(dataOra).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatGiorno(dataOra: string): string {
  const data = new Date(dataOra);
  const oggi = new Date();
  const domani = new Date();
  domani.setDate(oggi.getDate() + 1);

  if (data.toDateString() === oggi.toDateString()) return "Oggi";
  if (data.toDateString() === domani.toDateString()) return "Domani";
  return formatDate(dataOra.split("T")[0] ?? dataOra);
}

function nomePaziente(appuntamento: Appuntamento): string {
  if (appuntamento.pazienti) {
    return etichettaPaziente(appuntamento.pazienti);
  }
  return "Paziente da assegnare";
}

export function DashboardClient({
  appuntamenti,
  fetchError,
}: DashboardClientProps) {
  const [pazienteScheda, setPazienteScheda] = useState<PazienteScheda>("paola");

  const appuntamentiFiltrati = useMemo(
    () => filtraPerPazienteScheda(appuntamenti, pazienteScheda),
    [appuntamenti, pazienteScheda]
  );

  const schedaAttiva = getDashboardScheda(pazienteScheda);
  const pazienteCompleto = PAZIENTI_PRINCIPALI.find((p) => p.id === pazienteScheda)!;

  return (
    <div className={DASHBOARD_THEME.shell}>
      <header className={header.wrapper}>
        <p className={header.brand}>Gestione Visite</p>
        <h1 className={header.title}>Buongiorno!</h1>
        <p className={header.date}>
          {new Date().toLocaleDateString("it-IT", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
      </header>

      <section className="px-5 py-4">
        <Link href="/visite/nuova" className={nuovoAppuntamento.button}>
          <span className={nuovoAppuntamento.icon}>+</span>
          <span className={nuovoAppuntamento.label}>Nuovo Appuntamento</span>
        </Link>
      </section>

      <section className="px-5 pb-3">
        <div className={schede.wrapper}>
          {DASHBOARD_SCHEDE_PAZIENTI.map((scheda) => (
            <button
              key={scheda.id}
              type="button"
              onClick={() => setPazienteScheda(scheda.id)}
              className={cn(
                schede.button,
                pazienteScheda === scheda.id
                  ? scheda.activeClass
                  : schede.buttonInactive
              )}
            >
              {scheda.label}
            </button>
          ))}
        </div>
      </section>

      <section className="flex-1 px-5 pb-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className={appTheme.sectionTitle}>Prossimi appuntamenti</h2>
          <span className={cn(appTheme.badge, schedaAttiva.badgeClass)}>
            {appuntamentiFiltrati.length}
          </span>
        </div>

        {fetchError && (
          <div className={appTheme.error}>
            Impossibile caricare gli appuntamenti: {fetchError}
          </div>
        )}

        {appuntamentiFiltrati.length === 0 ? (
          <div className={appTheme.empty}>
            <p className="text-5xl">📅</p>
            <p className="mt-4 text-lg font-semibold text-slate-800">
              Nessun appuntamento
            </p>
            <p className="mt-1 text-sm text-slate-500">
              per {etichettaPaziente(pazienteCompleto)}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Tocca &quot;Nuovo Appuntamento&quot; per aggiungerne uno
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {appuntamentiFiltrati.map((appuntamento) => (
              <li key={appuntamento.id}>
                <Link
                  href={`/visite/${appuntamento.id}`}
                  className={appTheme.card}
                >
                  <div
                    className={cn(appTheme.dateBox, schedaAttiva.dateBoxClass)}
                  >
                    <span className={appTheme.dateLabel}>
                      {formatGiorno(appuntamento.data_ora)}
                    </span>
                    <span className={appTheme.timeLabel}>
                      {formatOra(appuntamento.data_ora)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={appTheme.patientName}>
                      {nomePaziente(appuntamento)}
                    </p>
                    <p className={appTheme.visitName}>
                      {descrizioneAppuntamento(appuntamento)}
                    </p>
                    {(appuntamento.nome_struttura ||
                      appuntamento.indirizzo_struttura) && (
                      <p className={appTheme.location}>
                        {[appuntamento.nome_struttura, appuntamento.indirizzo_struttura]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
