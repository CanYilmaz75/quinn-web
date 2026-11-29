import type { Metadata } from "next";
import { parseDemoSegment } from "@/app/demo-buchen/demo-segment";
import { buildSeoAlternates } from "@/content/public-site";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDemoIntentContent, parseDemoIntent } from "@/lib/demo-intent";
import { DemoBookingTool } from "./demo-booking-tool";

export const metadata: Metadata = {
 alternates: buildSeoAlternates("/demo-buchen"),
 title: "Demo buchen | Quinn",
 description: "Quinn in 15 Minuten kennenlernen: Dokumentationsentwürfe für Pflege und Medizin, fachliche Prüfung und manuelle Übergabe gemeinsam mit dem Gründer ansehen."
};
const valuePoints = [
  { title: "In Ihrer Sprache beginnen", description: "Gespräche und Notizen als Ausgangspunkt für deutsche Dokumentationsentwürfe. Ihre Sprachkombination klären wir gemeinsam." },
  { title: "Prüfung statt Blindflug", description: "Sie sehen den Entwurf, offene Angaben und den fachlichen Prüfschritt. Die Verantwortung bleibt bei Ihrem Team." },
  { title: "Ihr Fachsystem bleibt", description: "Wir besprechen die manuelle Übernahme in Ihr bestehendes System. Quinn ersetzt keine Pflege- oder Patientenakte." },
];
type DemoPageProps = { searchParams: Promise<{ intent?: string | string[]; segment?: string | string[] }> };
export default async function DemoBuchenPage({ searchParams }: DemoPageProps) {
 const params = await searchParams;
 const intent = parseDemoIntent(params.intent);
 const segment = params.segment === undefined && (intent === "sis" || intent === "handover") ? "care" : parseDemoSegment(params.segment);
 const intentContent = getDemoIntentContent("de", intent);
 return <div className="quinn-editorial-page quinn-demo-page">
  <SiteHeader demoContext={{ intent, segment: segment || "general" }} />
  <main id="main-content" className="quinn-demo-main">
   <section className="quinn-container quinn-demo-layout" aria-label="Quinn kennenlernen">
    <div className="quinn-demo-intro">
     <p className="quinn-demo-eyebrow">Ihre Demo mit Quinn</p>
     <h1>Lernen Sie Quinn<br />für Ihr Team kennen.</h1>
     <p className="quinn-demo-lead">In 15 Minuten zeigen wir Ihnen, wie aus Gesprächsinhalten ein strukturierter Dokumentationsentwurf wird. Für Pflege und Medizin – mit einem fiktiven Fall aus dem Arbeitsalltag.</p>

    </div>
    <div id="demo-formular" className="quinn-demo-form-region">
     <DemoBookingTool key={`${intent ?? "generic"}-${segment}`} initialSegment={segment} initialInterest={intentContent?.interest} heading={intentContent?.heading} />
    </div>
    <div className="quinn-demo-details">
     <div className="quinn-demo-points">{valuePoints.map(item => <article key={item.title}><h2>{item.title}</h2><p>{item.description}</p></article>)}</div>
     <p className="quinn-demo-person">Ihr Gesprächspartner: <strong>Can Yilmaz</strong><span> · Gründer von Quinn</span></p>
    </div>
   </section>
  </main>
  <SiteFooter />
 </div>;
}
