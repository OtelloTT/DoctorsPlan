"use client";

import { useState } from "react";
import { eliminaAppuntamentoAction } from "@/app/actions/appuntamenti";
import { cn } from "@/lib/utils";

type EliminaAppuntamentoButtonProps = {
  id: string;
  etichetta: string;
  onEliminato: (id: string) => void;
  className?: string;
};

export function EliminaAppuntamentoButton({
  id,
  etichetta,
  onEliminato,
  className,
}: EliminaAppuntamentoButtonProps) {
  const [pending, setPending] = useState(false);

  async function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();

    const conferma = window.confirm(
      `Vuoi cancellare l'appuntamento di ${etichetta}?\n\nL'operazione non può essere annullata.`
    );

    if (!conferma) return;

    setPending(true);

    const { error } = await eliminaAppuntamentoAction(id);

    setPending(false);

    if (error) {
      window.alert(error);
      return;
    }

    onEliminato(id);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      title="Cancella appuntamento"
      aria-label={`Cancella appuntamento di ${etichetta}`}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-sm font-bold text-red-600 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {pending ? (
        "…"
      ) : (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4 fill-none stroke-current stroke-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7h12z"
          />
          <path strokeLinecap="round" d="M10 11v5M14 11v5" />
        </svg>
      )}
    </button>
  );
}
