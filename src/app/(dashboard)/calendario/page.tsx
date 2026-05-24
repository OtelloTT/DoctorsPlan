import type { Metadata } from "next";
import { CalendarioView } from "@/components/calendario/calendario-view";
import { mockVisite } from "@/data/mock-visite";

export const metadata: Metadata = {
  title: "Calendario",
};

export default function CalendarioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Calendario</h1>
        <p className="text-text-muted">Vista mensile degli appuntamenti</p>
      </div>
      <CalendarioView visite={mockVisite} />
    </div>
  );
}
