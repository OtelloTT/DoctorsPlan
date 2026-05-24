"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Paziente } from "@/types/paziente";

type PazienteFormProps = {
  paziente?: Paziente;
};

export function PazienteForm({ paziente }: PazienteFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{paziente ? "Modifica paziente" : "Dati paziente"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="nome" className="text-sm font-medium text-text">
                Nome
              </label>
              <Input
                id="nome"
                name="nome"
                defaultValue={paziente?.nome}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="cognome" className="text-sm font-medium text-text">
                Cognome
              </label>
              <Input
                id="cognome"
                name="cognome"
                defaultValue={paziente?.cognome}
                required
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-text">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue={paziente?.email}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="telefono" className="text-sm font-medium text-text">
                Telefono
              </label>
              <Input
                id="telefono"
                name="telefono"
                type="tel"
                defaultValue={paziente?.telefono}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="dataNascita"
                className="text-sm font-medium text-text"
              >
                Data di nascita
              </label>
              <Input
                id="dataNascita"
                name="dataNascita"
                type="date"
                defaultValue={paziente?.dataNascita}
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="codiceFiscale"
                className="text-sm font-medium text-text"
              >
                Codice fiscale
              </label>
              <Input
                id="codiceFiscale"
                name="codiceFiscale"
                defaultValue={paziente?.codiceFiscale}
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button type="button">
              {paziente ? "Salva" : "Crea paziente"}
            </Button>
            <Button type="button" variant="secondary">
              Annulla
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
