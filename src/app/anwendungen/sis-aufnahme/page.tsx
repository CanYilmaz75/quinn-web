import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { CareUseCase } from "@/components/marketing/care-use-case";
export const metadata: Metadata = { alternates: buildSeoAlternates("/anwendungen/sis-aufnahme"), title: "SIS-Aufnahme mit KI vorbereiten | Quinn", description: "Aufnahmegespräche und Notizen zu SIS-Entwürfen ordnen. Offene Angaben klären, fachlich prüfen und manuell ins bestehende Pflegesystem übernehmen." };
export default function Page() { return <CareUseCase locale="de" kind="sis" />; }
