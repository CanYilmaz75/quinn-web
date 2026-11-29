import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { CareUseCase } from "@/components/marketing/care-use-case";
export const metadata: Metadata = { alternates: buildSeoAlternates("/anwendungen/schichtuebergabe"), title: "Schichtübergabe vorbereiten mit Quinn", description: "Gesprochene Übergabenotizen zu einem prüfbaren Pflegeprotokoll strukturieren. Beobachtungen, Maßnahmen und offene Punkte nachvollziehbar festhalten." };
export default function Page() { return <CareUseCase locale="de" kind="handover" />; }
