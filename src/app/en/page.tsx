import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { EqualPillarLanding } from "@/components/marketing/equal-pillar-landing";

export const metadata: Metadata = {
  alternates: buildSeoAlternates("/en"),
  title: "Quinn | AI documentation for nursing care and medicine",
  description: "Capture in your language, document in German. Quinn supports nursing care and medicine with structured drafts, professional review and manual handoff."
};

export default function HomePage() {
  return <EqualPillarLanding locale="en" />;
}
