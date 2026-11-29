import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { EqualPillarLanding } from "@/components/marketing/equal-pillar-landing";

export const metadata: Metadata = {
  alternates: buildSeoAlternates("/"),
  title: "Quinn | KI-Dokumentation für Pflege und Medizin",
  description: "Mehrsprachig erfassen, auf Deutsch dokumentieren: Quinn unterstützt Pflege und Medizin mit strukturierten Entwürfen, fachlicher Prüfung und manueller Übernahme."
};

export default function HomePage() {
  return <EqualPillarLanding locale="de" />;
}
