"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisitaStatusBadge } from "@/components/visite/visita-status-badge";
import type { Visita } from "@/types/visita";

type CalendarioViewProps = {
  visite: Visita[];
};

export function CalendarioView({ visite }: CalendarioViewProps) {
  const visitePerData = visite.reduce<Record<string, Visita[]>>((acc, visita) => {
    if (!acc[visita.data]) {
      acc[visita.data] = [];
    }
    acc[visita.data].push(visita);
    return acc;
  }, {});

  const dateOrdinate = Object.keys(visitePerData).sort();

  return (
    <div className="space-y-4">
      {dateOrdinate.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-text-muted">
            Nessun appuntamento in calendario
          </CardContent>
        </Card>
      ) : (
        dateOrdinate.map((data) => (
          <Card key={data}>
            <CardHeader>
              <CardTitle className="text-base">
                {new Date(data).toLocaleDateString("it-IT", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {visitePerData[data]
                  .sort((a, b) => a.ora.localeCompare(b.ora))
                  .map((visita) => (
                    <li
                      key={visita.id}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <div>
                        <p className="font-medium text-text">
                          {visita.ora} — {visita.pazienteNome}
                        </p>
                        <p className="text-sm text-text-muted">{visita.tipo}</p>
                      </div>
                      <VisitaStatusBadge stato={visita.stato} />
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
