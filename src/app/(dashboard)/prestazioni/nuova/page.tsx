import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nuova prestazione",
};

export default function NuovaPrestazionePage() {
  return (
    <div className="mx-auto max-w-lg space-y-6 px-1">
      <div>
        <Link
          href="/"
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          ← Torna alla dashboard
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-text">Nuova prestazione</h1>
        <p className="text-text-muted">
          Modulo in arrivo: qui potrai aggiungere una nuova prestazione al
          catalogo.
        </p>
      </div>
    </div>
  );
}
