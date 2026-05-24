import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Paziente } from "@/types/paziente";

type PazienteListProps = {
  pazienti: Paziente[];
};

export function PazienteList({ pazienti }: PazienteListProps) {
  if (pazienti.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-text-muted">
          Nessun paziente trovato
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {pazienti.map((paziente) => (
        <Link key={paziente.id} href={`/pazienti/${paziente.id}`}>
          <Card className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="font-medium text-text">
                  {paziente.cognome} {paziente.nome}
                </p>
                <p className="text-sm text-text-muted">
                  {paziente.email ?? paziente.telefono ?? "Nessun contatto"}
                </p>
              </div>
              {paziente.dataNascita && (
                <span className="text-sm text-text-muted">
                  {new Date(paziente.dataNascita).toLocaleDateString("it-IT")}
                </span>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
