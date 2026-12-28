import type { Metadata } from "next";

import { buildSeoAlternates } from "@/content/public-site";
import { Database, FileText, LockKeyhole, UserCheck } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { legalDetails } from "@/lib/legal-details";

export const metadata: Metadata = {
  alternates: buildSeoAlternates("/en/privacy"),
  title: "Privacy | Quinn",
  description: "Privacy information for Quinn, processed data, legal bases and data subject rights."
};

const quickFacts = [
  { label: "Controller", value: `${legalDetails.providerNameEn}, ${legalDetails.addressEn}. Contact: ${legalDetails.email}`, icon: UserCheck },
  { label: "Privacy contact", value: legalDetails.privacyContact, icon: LockKeyhole },
  { label: "Operation and database", value: "Vercel and Supabase, Frankfurt region", icon: Database },
  { label: "AI processing", value: "OpenAI for transcription and drafts, currently not limited to the EU", icon: FileText }
];

const privacySections = [
  [`1. Controller`, `The controller for this website, user accounts and customer administration is ${legalDetails.providerNameEn}, ${legalDetails.addressEn}. Contact: ${legalDetails.email}, ${legalDetails.phoneDisplay}. Can Yilmaz answers privacy questions at ${legalDetails.privacyContact}. No data protection officer is currently appointed.`],
  [`2. Care and medical content`, `The care facility or medical practice using Quinn is the controller for recordings, transcripts, reports and SIS. Quinn processes this content on its behalf under Art. 28 GDPR. Data subjects should therefore contact their facility or practice first. The information on the application describes what happens technically.`],
  [`3. Visiting the website`, `When you open the website, our hosting provider Vercel processes technically necessary data such as IP address, time, requested page and browser details to deliver and protect it. The legal basis is our legitimate interest in secure operation (Art. 6(1)(f) GDPR). Vercel Web Analytics is loaded only with consent (Art. 6(1)(a) GDPR, Section 25(1) TDDDG). You may withdraw consent at any time for the future.`],
  [`4. Demo request`, `For a request we process name, email address, organisation and topic, plus optional details such as phone number, team size and country. The legal basis is pre-contractual steps (Art. 6(1)(b) GDPR) or our legitimate interest in answering requests (point (f)). The request is stored with Supabase and delivered to us by email through Google. Please do not send health data through the form.`],
  [`5. Newsletter`, `For the newsletter we process your email address and where you signed up, based on your consent (Art. 6(1)(a) GDPR). You may withdraw consent at any time by email. We will then no longer use the address for the newsletter.`],
  [`6. User account`, `For accounts we process name, email address, role, organisation, sign-in data and logs of important actions. This is needed to provide the service, protect access and trace changes (Art. 6(1)(b) and (f) GDPR). Accounts are created by invitation only.`],
  [`7. Recording and AI processing`, `Users can record conversations, upload audio or enter text. OpenAI converts audio to text and creates drafts for reports, SIS and medical documents. In a SIS conversation, audio may be transmitted to OpenAI while the conversation is taking place, to identify open topics and suggest questions. All results are drafts and are reviewed by professionals. Quinn makes no automated decisions within the meaning of Art. 22 GDPR and provides no diagnoses.`],
  [`8. Health data and agreement to recording`, `Content may include health data under Art. 9 GDPR. The facility or practice determines the legal basis and informs data subjects. Before recording, the agreement of those involved must be confirmed in Quinn. It is voluntary and can be withdrawn for the future by contacting the facility or practice. It can then delete recordings and transcripts in Quinn; reviewed documentation may be kept for legal reasons.`],
  [`9. Recipients`, `We use these providers: Vercel to operate the website and application, Supabase for sign-in, database and file storage, OpenAI for transcription and AI drafts, and Google to deliver demo requests by email. The application runs in Vercel's Frankfurt region and the Supabase database is also located in Frankfurt.`],
  [`10. Processing outside the EU`, `AI processing by OpenAI is currently not limited to the EU. Content may be processed in the USA in particular. Access from third countries is also possible at Vercel, Supabase and Google. Depending on the provider, transfers are based on EU standard contractual clauses or an adequacy decision (Art. 45 and 46 GDPR). Information on the safeguards is available on request. OpenAI states that API content is not used for training by default and may generally be stored for up to 30 days to detect abuse.`],
  [`11. Retention`, `Care consultation and SIS recordings are deleted no later than six months after storage. In medicine, the defaults are 7 days for recordings, 30 days for transcripts and exports, and 365 days for drafts that were not approved. Approved medical documents and their transcripts, as well as care reports, transcripts and SIS, remain stored until the facility or practice instructs deletion or the contract ends, unless a statutory obligation applies. Technical records of AI use are deleted after 400 days. We delete demo requests once they are settled and no business relationship or statutory obligation exists.`],
  [`12. Storage on the device`, `Quinn uses necessary cookies for sign-in. During a recording, the application keeps an unencrypted backup copy in the browser so that the conversation is not lost in a crash. It is deleted once the recording is stored or discarded, and after confirmation at sign-out. If it remains, it is deleted the next time the application is opened after 24 hours. Both are required for the requested service (Section 25(2) no. 2 TDDDG).`],
  [`13. Your rights`, `Subject to the GDPR, you have the right of access, rectification, erasure, restriction of processing and data portability. You may withdraw consent at any time for the future. You may object to processing based on legitimate interests on grounds relating to your particular situation. You may complain to a data protection supervisory authority, for example the Hessian Commissioner for Data Protection and Freedom of Information.`],
  [`14. Required details and changes`, `Mandatory details in forms and accounts are needed to answer the request or provide the service. We update this information when processing, providers or the law change.`]
];

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="text-xs font-semibold text-muted-foreground">{children}</p>; }

export default function PrivacyPage() {
  return (
    <main className="quinn-editorial-page min-h-screen bg-white text-foreground">
      <SiteHeader locale="en" />
      <section className="quinn-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="max-w-xl">
            <Eyebrow>Privacy</Eyebrow>
            <h1 className="mt-5 quinn-h2">Privacy information</h1>
            <p className="mt-5 text-base leading-7 text-secondary-foreground">These notes describe the current processing for the website and Quinn application. Customer-specific processing, legal bases, retention periods and transfer assessments are additionally defined for the applicable contract and use case.</p>
            <p className="mt-6 text-sm text-muted-foreground">Last updated: {legalDetails.lastUpdatedEn}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {quickFacts.map((item) => { const Icon = item.icon; return <div key={item.label} className="border-t border-border py-5"><Icon className="h-4 w-4 text-foreground" /><p className="mt-4 text-xs font-semibold text-muted-foreground">{item.label}</p><p className="mt-2 text-sm leading-6 text-secondary-foreground">{item.value}</p></div>; })}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 sm:py-20"><div className="quinn-container grid gap-10 lg:grid-cols-[0.72fr_1.28fr]"><div><Eyebrow>Required information</Eyebrow><h2 className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-5xl">Processing explained transparently.</h2></div><div className="space-y-8">{privacySections.map(([title, body]) => <section key={title}><h3 className="text-xl font-semibold text-foreground">{title}</h3><p className="mt-3 text-sm leading-7 text-secondary-foreground">{body}</p></section>)}</div></div></section>
      <SiteFooter locale="en" />
    </main>
  );
}
