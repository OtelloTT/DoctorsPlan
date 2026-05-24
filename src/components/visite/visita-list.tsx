import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { VisitaStatusBadge } from "./visita-status-badge";
import type { Visita } from "@/types/visita";

type VisitaListProps = {
  visite: Visita[];
};

export function VisitaList({ visite }: VisitaListProps) {
  if (visite.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-text-muted">
          Nessuna visita trovata
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {visite.map((visita) => (
        <Link key={visita.id} href={`/visite/${visita.id}`}>
          <Card className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-text">{visita.pazienteNome}</p>
                <p className="text-sm text-text-muted">
                  {visita.data} · {visita.ora} · {visita.tipo}
                </p>
              </div>
              <VisitaStatusBadge stato={visita.stato} />
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
