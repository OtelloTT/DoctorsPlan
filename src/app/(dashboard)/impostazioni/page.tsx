import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Impostazioni",
};

export default function ImpostazioniPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Impostazioni</h1>
        <p className="text-text-muted">Profilo e preferenze dell&apos;account</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profilo</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="nome" className="text-sm font-medium text-text">
                Nome
              </label>
              <Input id="nome" name="nome" placeholder="Mario" />
            </div>
            <div className="space-y-2">
              <label htmlFor="cognome" className="text-sm font-medium text-text">
                Cognome
              </label>
              <Input id="cognome" name="cognome" placeholder="Rossi" />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-text">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="mario.rossi@esempio.it"
              />
            </div>
            <Button type="button">Salva modifiche</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
