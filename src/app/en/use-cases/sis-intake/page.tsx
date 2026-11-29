import type { Metadata } from "next";
import { buildSeoAlternates } from "@/content/public-site";
import { CareUseCase } from "@/components/marketing/care-use-case";
export const metadata: Metadata = { alternates: buildSeoAlternates("/en/use-cases/sis-intake"), title: "Prepare SIS intake with AI | Quinn", description: "Organise intake conversations and notes into reviewable SIS drafts. Clarify missing details, review professionally and transfer manually into your care system." };
export default function Page() { return <CareUseCase locale="en" kind="sis" />; }
