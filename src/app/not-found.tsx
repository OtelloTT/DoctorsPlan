import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-4xl font-bold text-text">404</h1>
      <p className="text-text-muted">Pagina non trovata</p>
      <Link
        href="/"
        className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
      >
        Torna alla dashboard
      </Link>
    </div>
  );
}
