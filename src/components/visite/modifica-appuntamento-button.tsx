"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type ModificaAppuntamentoButtonProps = {
  id: string;
  className?: string;
};

export function ModificaAppuntamentoButton({
  id,
  className,
}: ModificaAppuntamentoButtonProps) {
  return (
    <Link
      href={`/visite/${id}/modifica`}
      title="Modifica appuntamento"
      aria-label="Modifica appuntamento"
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600 transition-colors hover:bg-blue-100",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4 fill-none stroke-current stroke-2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 6l3 3" />
      </svg>
    </Link>
  );
}
