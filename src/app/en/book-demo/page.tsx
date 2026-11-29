import type { Metadata } from "next";
import { parseDemoSegment } from "@/app/demo-buchen/demo-segment";
import { buildSeoAlternates } from "@/content/public-site";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDemoIntentContent, parseDemoIntent } from "@/lib/demo-intent";
import { EnglishDemoBookingTool } from "./demo-booking-tool";

export const metadata: Metadata = {
 alternates: buildSeoAlternates("/en/book-demo"),
 title: "Book a demo | Quinn",
 description: "Meet Quinn in 15 minutes: explore documentation drafts for nursing care and medicine, professional review and manual handoff with the founder."
};
const valuePoints = [
  { title: "Start in your language", description: "Use conversations and notes to prepare German documentation drafts. We discuss suitability for your language combination." },
  { title: "Review comes first", description: "See the draft, missing details and professional review step. Responsibility stays with your team." },
  { title: "Keep your existing system", description: "We discuss manual transfer into your existing system. Quinn replaces neither care nor patient records." },
];
type DemoPageProps = { searchParams: Promise<{ intent?: string | string[]; segment?: string | string[] }> };
export default async function DemoBuchenPage({ searchParams }: DemoPageProps) {
 const params = await searchParams;
 const intent = parseDemoIntent(params.intent);
 const segment = params.segment === undefined && (intent === "sis" || intent === "handover") ? "care" : parseDemoSegment(params.segment);
 const intentContent = getDemoIntentContent("en", intent);
 return <div className="quinn-editorial-page quinn-demo-page">
  <SiteHeader locale="en" demoContext={{ intent, segment: segment || "general" }} />
  <main id="main-content" className="quinn-demo-main">
   <section className="quinn-container quinn-demo-layout" aria-label="Meet Quinn">
    <div className="quinn-demo-intro">
     <p className="quinn-demo-eyebrow">Your Quinn demo</p>
     <h1>Meet Quinn.<br />See it in your workflow.</h1>
     <p className="quinn-demo-lead">In 15 minutes, see how conversation content becomes a structured documentation draft. For nursing care and medicine, using a fictional everyday case.</p>

    </div>
    <div id="demo-form" className="quinn-demo-form-region">
     <EnglishDemoBookingTool key={`${intent ?? "generic"}-${segment}`} initialSegment={segment} initialInterest={intentContent?.interest} heading={intentContent?.heading} />
    </div>
    <div className="quinn-demo-details">
     <div className="quinn-demo-points">{valuePoints.map(item => <article key={item.title}><h2>{item.title}</h2><p>{item.description}</p></article>)}</div>
     <p className="quinn-demo-person">Your contact: <strong>Can Yilmaz</strong><span> · Founder of Quinn</span></p>
    </div>
   </section>
  </main>
  <SiteFooter locale="en" />
 </div>;
}
