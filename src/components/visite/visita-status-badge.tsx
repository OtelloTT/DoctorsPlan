import { STATO_VISITA_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { StatoVisita } from "@/types/visita";

const statoStyles: Record<StatoVisita, string> = {
  in_attesa: "bg-amber-50 text-amber-700",
  confermata: "bg-blue-50 text-blue-700",
  completata: "bg-green-50 text-green-700",
  annullata: "bg-red-50 text-red-700",
};

type VisitaStatusBadgeProps = {
  stato: StatoVisita;
};

export function VisitaStatusBadge({ stato }: VisitaStatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium",
        statoStyles[stato]
      )}
    >
      {STATO_VISITA_LABELS[stato]}
    </span>
  );
}
