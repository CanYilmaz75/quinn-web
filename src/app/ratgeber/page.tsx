import type { Metadata } from "next";

import { GuideHub } from "@/components/marketing/guide-article";
import { guideAlternates, guidePath } from "@/content/guide";

const title = "Ratgeber: Dokumentation in Pflege und Medizin | Quinn";
const description = "Ratgeber zu Pflegedokumentation, SIS, Pflegebericht, Schichtübergabe und KI: verständliche Erklärungen, Beispiele und Checklisten für Pflege und Medizin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: guideAlternates(guidePath),
  openGraph: { title, description, url: guidePath, siteName: "Quinn", locale: "de_DE", type: "website" }
};

export default function Page() {
  return <GuideHub />;
}
