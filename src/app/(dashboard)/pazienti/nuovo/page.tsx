import type { Metadata } from "next";
import Link from "next/link";
import { PazienteForm } from "@/components/pazienti/paziente-form";

export const metadata: Metadata = {
  title: "Nuovo paziente",
};

export default function NuovoPazientePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/pazienti"
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          ← Torna ai pazienti
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-text">Nuovo paziente</h1>
        <p className="text-text-muted">Inserisci i dati del nuovo paziente</p>
      </div>
      <PazienteForm />
    </div>
  );
}
