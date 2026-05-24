"use client";

import { apriGoogleMapsDirections } from "@/lib/maps";
import { cn } from "@/lib/utils";

type MapsDirectionsButtonProps = {
  destinazione?: string | null;
  getDestinazione?: () => string;
  className?: string;
};

export function MapsDirectionsButton({
  destinazione,
  getDestinazione,
  className,
}: MapsDirectionsButtonProps) {
  function handleClick() {
    const address = (getDestinazione?.() ?? destinazione ?? "").trim();
    if (!address) return;
    apriGoogleMapsDirections(address);
  }

  const hasAddress = Boolean(
    (getDestinazione?.() ?? destinazione ?? "").trim()
  );

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!hasAddress && !getDestinazione}
      title="Apri indicazioni su Google Maps"
      aria-label="Apri indicazioni su Google Maps"
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-base text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700 disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-current"
      >
        <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11v6a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-6zm2.2-4 1 3h7.6l1-3H7.2zM7 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
      </svg>
    </button>
  );
}
