export const INDIRIZZO_PARTENZA = "Via Milano 125/17, Garbagnate Milanese";

export function googleMapsDirectionsUrl(destinazione: string): string {
  const origin = encodeURIComponent(INDIRIZZO_PARTENZA);
  const destination = encodeURIComponent(destinazione.trim());

  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
}

export function apriGoogleMapsDirections(destinazione: string): void {
  const address = destinazione.trim();
  if (!address) return;

  window.open(googleMapsDirectionsUrl(address), "_blank", "noopener,noreferrer");
}
