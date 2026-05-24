"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h2 className="text-xl font-semibold text-text">Si è verificato un errore</h2>
      <p className="max-w-md text-center text-sm text-text-muted">
        {error.message || "Qualcosa è andato storto. Riprova."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
      >
        Riprova
      </button>
    </div>
  );
}
