import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { CareUseCase } from "@/components/marketing/care-use-case";
export const metadata: Metadata = { alternates: buildSeoAlternates("/en/use-cases/care-handover"), title: "Prepare nursing shift handovers | Quinn", description: "Turn spoken handover notes into a reviewable care protocol. Keep observations, actions and open points clear, with professional review and manual transfer." };
export default function Page() { return <CareUseCase locale="en" kind="handover" />; }
