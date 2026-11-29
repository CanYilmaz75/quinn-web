import type { Route } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, Mic, Plus } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { TrackedDemoLink } from "@/components/analytics/tracked-demo-link";
import { buildFaqJsonLd } from "@/content/public-site";
import styles from "./care-use-case.module.css";

type Locale = "de" | "en";
type Kind = "sis" | "handover";
type Pair = readonly [string, string];
type UseCaseCopy = {
  eyebrow: string; title: string; accent: string; intro: string;
  heroSource: string; heroResult: Pair; heroOpen: string;
  benefitTitle: string; benefits: readonly Pair[];
  workflowIntro: string; steps: readonly Pair[];
  exampleTitle: string; exampleIntro: string; source: string;
  draftTitle: string; draft: readonly Pair[]; question: string; questionNote: string;
  structureTitle: string; structureText: string; themes?: readonly string[];
  limitTitle: string; limits: readonly Pair[]; faq: readonly Pair[];
  relatedTitle: string; relatedText: string; closing: string; closingText: string;
};

const copy: Record<Locale, Record<Kind, UseCaseCopy>> = {
  de: {
    sis: {
      eyebrow: "Pflege · SIS-Aufnahme",
      title: "Im Gespräch bleiben.", accent: "Die SIS vorbereiten.",
      intro: "Zuhören, nachfragen, die Person kennenlernen. Quinn ordnet Angaben aus dem Aufnahmegespräch für einen SIS-Entwurf. Sie prüfen die Inhalte und ergänzen Ihre pflegefachliche Einschätzung.",
      heroSource: "„In meinem Zimmer gehe ich mit dem Rollator. Zum Speiseraum hätte ich gern jemanden an meiner Seite.“",
      heroResult: ["Mobilität und Beweglichkeit", "Bewohnerin gibt an, sich im Zimmer mit dem Rollator fortzubewegen. Für den Weg zum Speiseraum wünscht sie Begleitung."],
      heroOpen: "Welcher Unterstützungsbedarf besteht tatsächlich?",
      benefitTitle: "Erst die Person. Dann die Formulierung.",
      benefits: [
        ["Beim Gespräch bleiben", "Wünsche und Gewohnheiten aufnehmen, ohne jeden Satz schon für ein Formular auszuformulieren."],
        ["Angaben geordnet vorfinden", "Mit einem nach Themen gegliederten Entwurf weiterarbeiten, statt das Gespräch von Grund auf nachzuschreiben."],
        ["Gezielt weiterfragen", "Vorhandene Aussagen von fehlenden Angaben unterscheiden. Was noch offen ist, klärt die Pflegefachkraft."]
      ],
      workflowIntro: "Vom ersten Gespräch bis zum geprüften Text: vier Schritte, mit einer bewussten fachlichen Prüfung vor der Übernahme.",
      steps: [
        ["Person & Aufnahme vorbereiten", "Person zuordnen, SIS-Vorbereitung starten und Einwilligung sowie Rahmen der Aufnahme klären."],
        ["Gespräch erfassen", "Gespräch aufzeichnen oder vorhandene Notizen eingeben. Wünsche, Ressourcen und Beobachtungen konkret benennen."],
        ["SIS-Entwurf prüfen", "Themenfelder mit der Quelle abgleichen. Fehlendes erfragen und die pflegefachliche Einschätzung selbst ergänzen."],
        ["Übernahme ins Fachsystem", "Geprüfte SIS-Abschnitte einzeln kopieren und manuell in die bestehende Pflegedokumentation übernehmen."]
      ],
      exampleTitle: "Ein Wunsch ist noch kein festgestellter Hilfebedarf.",
      exampleIntro: "Die Aussage der Bewohnerin bleibt als ihre Perspektive erkennbar. Der Entwurf macht daraus weder eine beobachtete Einschränkung noch eine Risikoeinschätzung.",
      source: "Pflegefachkraft: „Wie kommen Sie hier im Alltag zurecht?“ Bewohnerin: „In meinem Zimmer gehe ich mit dem Rollator. Zum Speiseraum hätte ich gern jemanden an meiner Seite.“ Weitere Angaben zur Mobilität oder zum tatsächlichen Hilfebedarf liegen in diesem Beispiel nicht vor.",
      draftTitle: "SIS · Auszug aus Themenfeld 2",
      draft: [
        ["Mobilität und Beweglichkeit", "Bewohnerin gibt an, sich im Zimmer mit dem Rollator fortzubewegen. Für den Weg zum Speiseraum wünscht sie Begleitung."],
        ["Nicht dokumentiert", "Beobachtete Mobilität, Art und Umfang eines tatsächlichen Unterstützungsbedarfs."]
      ],
      question: "Wünscht die Bewohnerin Gesellschaft, Orientierung oder konkrete körperliche Unterstützung?",
      questionNote: "Im weiteren Gespräch und durch fachliche Einschätzung klären; nicht aus dem Wunsch ableiten.",
      structureTitle: "Sechs Themen. Kein automatisches Gesamtbild.",
      structureText: "Die Themenfelder geben dem Entwurf Orientierung. Sie belegen nicht, dass alle Informationen erhoben wurden. Das Beispiel zeigt nur einen Auszug; die anderen Themen sind damit nicht beurteilt.",
      themes: ["Kognitive und kommunikative Fähigkeiten", "Mobilität und Beweglichkeit", "Krankheitsbezogene Anforderungen und Belastungen", "Selbstversorgung", "Leben in sozialen Beziehungen", "Wohnen / Häuslichkeit"],
      limitTitle: "Die Einschätzung bleibt Ihre Aufgabe.",
      limits: [
        ["Keine fertige SIS auf Knopfdruck", "Quinn bereitet vorhandene Angaben vor. Vollständigkeit, fachliche Bewertung und Fortschreibung liegen bei der Pflegefachkraft. Eine MD-Konformität wird nicht zugesichert."],
        ["Ihr Pflegesystem bleibt führend", "Die Übernahme erfolgt manuell. Quinn ersetzt weder Bewohnerakte noch Maßnahmenplanung und leitet keine Pflegeentscheidungen aus dem Gespräch ab."]
      ],
      faq: [
        ["Erstellt Quinn eine vollständige SIS?", "Nein. Aus den bereitgestellten Gesprächsinhalten und Notizen entsteht ein Entwurf. Nicht erhobene Informationen müssen Sie klären. Auch sechs Themenfelder bedeuten nicht, dass die SIS vollständig oder fachlich abgeschlossen ist."],
        ["Kann ein Wunsch als Unterstützungsbedarf erscheinen?", "Ein Wunsch muss als Aussage der Person erkennbar bleiben. Ob und welche Unterstützung erforderlich ist, beurteilt die Pflegefachkraft. Prüfen Sie insbesondere, ob der Entwurf Aussagen und Beobachtungen korrekt auseinanderhält."],
        ["Passt der Ablauf auch zur ambulanten Pflege?", "Den konkreten Ablauf und die passende Themenstruktur klären wir mit Ihrem Team. Die hier gezeigten sechs Themen orientieren sich am stationären Kontext; im ambulanten Kontext ist insbesondere die Haushaltsführung zu berücksichtigen."],
        ["Wie kommt der Text in unser Fachsystem?", "Sie prüfen die SIS-Abschnitte, kopieren sie einzeln und übernehmen sie manuell an der passenden Stelle. Eine automatische Synchronisation mit dem Pflegesystem wird hier nicht angeboten."],
        ["Was lässt sich im Pilot sinnvoll prüfen?", "Messwerte im Pilot können Bearbeitungszeit einschließlich Prüfung, Korrekturbedarf und offene Angaben sein. Wir vereinbaren den Vergleich mit Ihrem Team; belastbare Zeit- oder Qualitätsvorteile werden nicht vorweggenommen."]
      ],
      relatedTitle: "Nach der Aufnahme: Übergaben vorbereiten.",
      relatedText: "Auch einzelne gesprochene Notizen aus dem Pflegealltag lassen sich als prüfbarer Entwurf für die nächste Übergabe ordnen.",
      closing: "Wie klingt das in Ihrem Pflegealltag?",
      closingText: "Wir zeigen die SIS-Vorbereitung an einem fiktiven Fall und besprechen Aufnahme, fachliche Prüfung und die manuelle Übernahme mit Ihrem Team."
    },
    handover: {
      eyebrow: "Pflege · Übergabeprotokoll",
      title: "Schichtübergabe vorbereiten.", accent: "Mit klaren Notizen.",
      intro: "Was haben Sie beobachtet, was wurde getan, was ist noch offen? Quinn strukturiert Ihre gesprochenen Angaben als Entwurf eines Übergabeprotokolls. Sie prüfen den Inhalt, bevor Sie ihn weitergeben.",
      heroSource: "„Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen. Sie sagte: Ich habe gerade keinen Appetit. Ich habe ihr Joghurt angeboten.“",
      heroResult: ["Beobachtung", "Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen."],
      heroOpen: "Wie hat Frau L. auf das Angebot reagiert?",
      benefitTitle: "Weniger nachformulieren. Klarer weitergeben.",
      benefits: [
        ["Mit den eigenen Worten beginnen", "Eine konkrete Situation sprechen, statt erst eine ausgefeilte Übergabenotiz zu formulieren."],
        ["Aussagen auseinanderhalten", "Beobachtungen, Angaben der Bewohnerin und durchgeführte Maßnahmen im Entwurf getrennt lesen."],
        ["Offene Punkte besprechen", "Den geprüften Text als Grundlage für Ihre Übergabe nutzen. Nicht dokumentierte Angaben bleiben zu klären."]
      ],
      workflowIntro: "Ein Entwurf aus Ihren Angaben – nicht aus einer automatisch zusammengeführten Stationsübersicht.",
      steps: [
        ["Übergabeprotokoll wählen", "Person und Anlass zuordnen. Vor einer Aufnahme Einwilligung und Einsatzrahmen klären."],
        ["Eigene Notizen erfassen", "Relevante Beobachtungen, Aussagen und tatsächlich durchgeführte Maßnahmen sprechen oder eingeben."],
        ["Entwurf fachlich prüfen", "Mit Ihren Angaben abgleichen, Fehler korrigieren und fehlende Informationen selbst ergänzen."],
        ["Geprüft weitergeben", "Den geprüften Inhalt für die Übergabebesprechung nutzen und nach Ihrem Ablauf manuell dokumentieren."]
      ],
      exampleTitle: "Das Gesagte ordnen. Nicht die Lücken füllen.",
      exampleIntro: "Ein knappes Beispiel aus dem Frühstück: Die Beobachtung und das Angebot sind dokumentiert. Eine Reaktion oder weitere Maßnahme lässt sich daraus nicht ableiten.",
      source: "Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen. Sie sagte: Ich habe gerade keinen Appetit. Ich habe ihr Joghurt angeboten. Zur Reaktion und zum weiteren Vorgehen habe ich noch keine Angaben.",
      draftTitle: "Übergabeprotokoll · Pflegeprotokoll-Struktur",
      draft: [
        ["Anlass", "Frühstück heute."],
        ["Beobachtung", "Frau L. hat beim Frühstück eine halbe Scheibe Brot gegessen."],
        ["Angaben des Bewohners", "Frau L. sagt: „Ich habe gerade keinen Appetit.“"],
        ["Durchgeführte Maßnahmen", "Joghurt angeboten."],
        ["Reaktion / Verlauf", "Nicht dokumentiert."],
        ["Weiteres Vorgehen", "Nicht dokumentiert."]
      ],
      question: "Wie hat Frau L. auf das Joghurtangebot reagiert?",
      questionNote: "Vor der Weitergabe klären und, falls bekannt, selbst ergänzen. Aus dem Angebot folgt nicht, dass sie den Joghurt gegessen hat.",
      structureTitle: "Eine Notiz mit Struktur. Kein Live-Bild der Station.",
      structureText: "In Quinn heißt dieser Pflegeprotokoll-Typ „Übergabeprotokoll“. Der Entwurf folgt der allgemeinen Pflegeprotokoll-Struktur und ordnet die von Ihnen gelieferten Inhalte. Er sammelt nicht selbstständig die Einträge der letzten Schicht.",
      limitTitle: "Ihre Angaben bestimmen den Ausschnitt.",
      limits: [
        ["Keine automatische Schichtübersicht", "Quinn liefert hier weder einen vollständigen Stationsbericht noch eine Live-Teamübersicht oder automatische Risikoerkennung. Prüfen Sie selbst, was für Ihre Übergabe relevant und noch zu ergänzen ist."],
        ["Übernahme ins Fachsystem", "Ihr Pflegesystem bleibt führend. Der geprüfte Text wird nach Ihrem Ablauf manuell übernommen; es gibt keine automatische Synchronisation mit der Bewohnerakte."]
      ],
      faq: [
        ["Fasst Quinn automatisch die letzte Schicht zusammen?", "Nein. Das Übergabeprotokoll strukturiert die von Ihnen bereitgestellten gesprochenen Angaben oder Notizen. Es aggregiert nicht automatisch sämtliche Einträge einer Schicht oder Station."],
        ["Ist das eine gemeinsame Live-Übersicht für das Team?", "Nein. Diese Anwendung bereitet einen Dokumentationsentwurf vor. Sie ersetzt weder Ihre Übergabebesprechung noch eine gemeinsame, laufend aktualisierte Stationsübersicht."],
        ["Wie werden fehlende Angaben behandelt?", "Fehlt eine Information in der Quelle, ist sie nicht dokumentiert. Prüfen Sie den Entwurf gegen Ihre Angaben und ergänzen Sie nur, was Sie tatsächlich wissen. Das Beispiel enthält deshalb keine erfundene Reaktion oder weitere Maßnahme."],
        ["Erkennt Quinn Risiken oder empfiehlt Maßnahmen?", "Die Anwendung dient der Dokumentationsvorbereitung, nicht der automatischen Risikoerkennung oder Beratung. Fachliche Einschätzung und Entscheidungen bleiben beim zuständigen Team."],
        ["Wie prüfen wir den Nutzen im Pilot?", "Messwerte im Pilot können die Zeit für Entwurf und Prüfung, nötige Korrekturen und fehlende Angaben umfassen. Wir vereinbaren einen Vergleich für Ihren Ablauf, statt eine feste Zeitersparnis zu versprechen."]
      ],
      relatedTitle: "Schon beim Aufnahmegespräch strukturiert beginnen.",
      relatedText: "Mit der SIS-Vorbereitung Gesprächsinhalte nach Themen ordnen – und Wünsche von fachlich festgestelltem Unterstützungsbedarf unterscheiden.",
      closing: "Eine Übergabe aus Ihren Worten.",
      closingText: "Sehen Sie das Übergabeprotokoll an einem fiktiven Beispiel. Gemeinsam klären wir, wie Erfassung, Prüfung und Weitergabe in Ihren Ablauf passen."
    }
  },
  en: {
    sis: {
      eyebrow: "Nursing care · SIS intake",
      title: "Stay in the conversation.", accent: "Prepare the SIS.",
      intro: "Listen, ask questions and get to know the person. Quinn organises intake conversations into German SIS drafts. You review the content and add your professional nursing assessment.",
      heroSource: "„In meinem Zimmer gehe ich mit dem Rollator. Zum Speiseraum hätte ich gern jemanden an meiner Seite.“",
      heroResult: ["Mobilität und Beweglichkeit", "Bewohnerin gibt an, sich im Zimmer mit dem Rollator fortzubewegen. Für den Weg zum Speiseraum wünscht sie Begleitung."],
      heroOpen: "What support does the resident actually need?",
      benefitTitle: "The person first. The wording afterwards.",
      benefits: [
        ["Stay with the conversation", "Capture wishes and routines without composing every sentence for a form as you go."],
        ["Find statements organised", "Continue from a draft organised by topic, rather than writing up the entire conversation from scratch."],
        ["Ask focused follow-up questions", "Distinguish available statements from missing information. The care professional clarifies what remains open."]
      ],
      workflowIntro: "From the first conversation to reviewed text: four steps, with professional review before transfer.",
      steps: [
        ["Prepare the person & recording", "Assign the person, start SIS preparation and establish consent and the recording framework."],
        ["Capture the conversation", "Record a conversation or enter existing notes. Describe wishes, resources and observations specifically."],
        ["Review the SIS draft", "Compare the topic fields with the source. Ask about missing details and add your professional nursing assessment."],
        ["Transfer into your care system", "Copy reviewed SIS sections individually and manually place them in your existing care documentation."]
      ],
      exampleTitle: "A wish is not an assessed support need.",
      exampleIntro: "The resident’s statement stays recognisable as her perspective. The draft does not turn it into an observed limitation or a risk assessment. Source and documentation are shown in German.",
      source: "Pflegefachkraft: „Wie kommen Sie hier im Alltag zurecht?“ Bewohnerin: „In meinem Zimmer gehe ich mit dem Rollator. Zum Speiseraum hätte ich gern jemanden an meiner Seite.“ Weitere Angaben zur Mobilität oder zum tatsächlichen Hilfebedarf liegen in diesem Beispiel nicht vor.",
      draftTitle: "SIS · Extract from topic field 2",
      draft: [
        ["Mobilität und Beweglichkeit", "Bewohnerin gibt an, sich im Zimmer mit dem Rollator fortzubewegen. Für den Weg zum Speiseraum wünscht sie Begleitung."],
        ["Nicht dokumentiert", "Beobachtete Mobilität, Art und Umfang eines tatsächlichen Unterstützungsbedarfs."]
      ],
      question: "Does the resident want company, orientation or specific physical support?",
      questionNote: "Clarify through further conversation and professional assessment; do not infer it from the wish.",
      structureTitle: "Six topics. Not an automatic complete picture.",
      structureText: "The topic fields guide the draft. They do not prove that all information has been collected. This example is an extract only; it does not assess the other topics.",
      themes: ["Cognitive and communication abilities", "Mobility and movement", "Illness-related requirements and burdens", "Self-care", "Social relationships", "Living environment / home life"],
      limitTitle: "The assessment remains yours.",
      limits: [
        ["Not a finished SIS at a click", "Quinn prepares the information provided. Completeness, professional assessment and ongoing updates remain the care professional’s responsibility. Compliance with German Medical Service requirements is not guaranteed."],
        ["Your care system stays authoritative", "Transfer is manual. Quinn replaces neither resident records nor care planning, and does not derive care decisions from the conversation."]
      ],
      faq: [
        ["Does Quinn create a complete SIS?", "No. It prepares a draft from the conversation content and notes you provide. You must clarify information that has not been collected. Six topic fields do not mean the SIS is complete or professionally finalised."],
        ["Can a wish become an assessed support need?", "A wish must remain identifiable as the person’s statement. The care professional assesses whether support is needed and what it involves. In particular, check that statements and observations remain distinct."],
        ["Does this also work for home care?", "We discuss the workflow and appropriate topic structure with your team. The six topics shown here reflect residential care; home care needs to account for household management in particular."],
        ["How does the text reach our care system?", "Review the SIS sections, copy them individually and manually place them where needed. This workflow does not offer automatic synchronisation with your care system."],
        ["What can we evaluate in a pilot?", "Pilot measures can include time spent drafting and reviewing, corrections needed and missing information. We agree a comparison with your team rather than assume time or quality gains."]
      ],
      relatedTitle: "After intake: prepare for handover.",
      relatedText: "Individual spoken notes from daily care can also be organised into a reviewable draft for your next handover.",
      closing: "What would this sound like in your team?",
      closingText: "Explore SIS preparation through a fictional case. We discuss recording, professional review and manual transfer with your team."
    },
    handover: {
      eyebrow: "Nursing care · Handover protocol",
      title: "Prepare for shift handover.", accent: "With clearer notes.",
      intro: "What did you observe, what was done and what remains open? Quinn structures your spoken statements into a German handover-protocol draft. You check the content before passing it on.",
      heroSource: "„Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen. Sie sagte: Ich habe gerade keinen Appetit. Ich habe ihr Joghurt angeboten.“",
      heroResult: ["Beobachtung", "Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen."],
      heroOpen: "How did Ms L. respond to the offer?",
      benefitTitle: "Less rewording. A clearer starting point.",
      benefits: [
        ["Start in your own words", "Speak about a specific situation rather than first composing a polished handover note."],
        ["Keep statements distinct", "Read observations, the resident’s statements and actions taken as separate parts of the draft."],
        ["Discuss what is still open", "Use the reviewed text to support your handover. Undocumented details remain to be clarified."]
      ],
      workflowIntro: "A draft from your information — not an automatically assembled overview of the ward.",
      steps: [
        ["Select the handover protocol", "Assign the person and context. Establish consent and the usage framework before recording."],
        ["Capture your own notes", "Speak or enter relevant observations, statements and actions actually taken."],
        ["Review the draft professionally", "Compare it with your information, correct errors and add missing details yourself."],
        ["Share after review", "Use the reviewed content for the handover discussion and document it manually according to your workflow."]
      ],
      exampleTitle: "Organise the words. Don’t fill the gaps.",
      exampleIntro: "A short breakfast example: the observation and the offer are documented. Neither a response nor a further action can be inferred. Source and documentation are shown in German.",
      source: "Frau L. hat heute beim Frühstück eine halbe Scheibe Brot gegessen. Sie sagte: Ich habe gerade keinen Appetit. Ich habe ihr Joghurt angeboten. Zur Reaktion und zum weiteren Vorgehen habe ich noch keine Angaben.",
      draftTitle: "Handover protocol · General care-note structure",
      draft: [
        ["Anlass", "Frühstück heute."],
        ["Beobachtung", "Frau L. hat beim Frühstück eine halbe Scheibe Brot gegessen."],
        ["Angaben des Bewohners", "Frau L. sagt: „Ich habe gerade keinen Appetit.“"],
        ["Durchgeführte Maßnahmen", "Joghurt angeboten."],
        ["Reaktion / Verlauf", "Nicht dokumentiert."],
        ["Weiteres Vorgehen", "Nicht dokumentiert."]
      ],
      question: "How did Ms L. respond to the offer of yoghurt?",
      questionNote: "Clarify before sharing and add the answer yourself if known. An offer does not establish that she ate the yoghurt.",
      structureTitle: "A structured note. Not a live ward overview.",
      structureText: "In Quinn, this care-protocol type is called “Übergabeprotokoll” (handover protocol). The draft follows the general care-note structure and organises the information you supply. It does not independently collect the previous shift’s entries.",
      limitTitle: "Your information sets the scope.",
      limits: [
        ["No automatic shift overview", "This workflow provides neither a complete ward report, a live team feed nor automatic risk detection. You decide what matters for the handover and what still needs to be added."],
        ["Manual transfer to your care system", "Your care system remains authoritative. Transfer reviewed text manually according to your workflow; there is no automatic synchronisation with resident records."]
      ],
      faq: [
        ["Does Quinn automatically summarise the last shift?", "No. The handover protocol structures the spoken statements or notes you provide. It does not automatically aggregate all entries from a shift or ward."],
        ["Is this a shared live overview for the team?", "No. This use case prepares a documentation draft. It replaces neither your handover discussion nor a shared, continuously updated ward overview."],
        ["How are missing details handled?", "Information missing from the source is not documented. Check the draft against your statements and only add what you actually know. This is why the example contains no invented response or further action."],
        ["Does Quinn detect risks or recommend actions?", "This workflow prepares documentation; it does not provide automatic risk detection or advice. Professional assessment and decisions remain with the responsible team."],
        ["How can we assess value in a pilot?", "Pilot measures can include drafting and review time, corrections required and missing information. We agree a comparison for your workflow instead of promising a fixed time saving."]
      ],
      relatedTitle: "Start with structure at intake.",
      relatedText: "Use SIS preparation to organise conversation content by topic — keeping wishes distinct from professionally assessed support needs.",
      closing: "A handover from your own words.",
      closingText: "See the handover protocol through a fictional example. Together, we assess how capture, review and sharing fit your workflow."
    }
  }
};

const labels = {
  de: { demo: "Demo anfragen", example: "Beispiel lesen", fiction: "Fiktives Beispiel · keine Live-Demo", source: "Gesprochene Angaben · Auszug", draft: "Strukturierter Entwurf · ungeprüft", open: "Noch zu klären", process: "So arbeiten Sie mit Quinn", exampleLabel: "Vom Gespräch zum Entwurf", fullSource: "01 / Bereitgestellte Quelle", fullDraft: "02 / Entwurf zur Prüfung", sourceNote: "Redaktionelles Beispiel. Keine echten Bewohnerdaten. Kein Nachweis einer geprüften Ausgabequalität.", faq: "Fragen aus dem Pflegealltag", related: "Auch für Ihren Alltag", sis: "SIS-Aufnahme entdecken", handover: "Schichtübergabe vorbereiten", privacy: "Datenschutz & Verantwortlichkeiten" },
  en: { demo: "Request a demo", example: "Read the example", fiction: "Fictional example · not a live demo", source: "Spoken statements · extract in German", draft: "Structured German draft · unreviewed", open: "To clarify", process: "Working with Quinn", exampleLabel: "From conversation to draft", fullSource: "01 / Supplied source · German", fullDraft: "02 / Draft for review · German", sourceNote: "Editorial example. No real resident data. Not evidence of validated output quality.", faq: "Questions from care teams", related: "Also for your daily work", sis: "Explore SIS intake", handover: "Explore handover preparation", privacy: "Privacy & responsibilities" }
} as const;

export function CareUseCase({ locale, kind }: { locale: Locale; kind: Kind }) {
  const t = copy[locale][kind];
  const l = labels[locale];
  const demoHref = `${locale === "de" ? "/demo-buchen" : "/en/book-demo"}?intent=${kind}&segment=care` as Route;
  const relatedHref = (kind === "sis"
    ? locale === "de" ? "/anwendungen/schichtuebergabe" : "/en/use-cases/care-handover"
    : locale === "de" ? "/anwendungen/sis-aufnahme" : "/en/use-cases/sis-intake") as Route;
  const demo = <TrackedDemoLink href={demoHref} locale={locale} source="seo-landing" className={styles.button}>{l.demo}<ArrowRight size={18} aria-hidden="true" /></TrackedDemoLink>;

  return <div className={styles.page}>
    <SiteHeader locale={locale} />
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(t.faq.map(([question, answer]) => ({ question, answer })))) }} />
      <section className={`${styles.frame} ${styles.hero}`} aria-labelledby="use-case-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 id="use-case-title">{t.title}<span>{t.accent}</span></h1>
          <p className={styles.lead}>{t.intro}</p>
          <div className={styles.actions}>{demo}<a href="#beispiel" className={styles.textLink}>{l.example}<ArrowDown size={16} aria-hidden="true" /></a></div>
        </div>
        <figure className={styles.specimen}>
          <figcaption>{l.fiction}</figcaption>
          <div className={styles.spoken}>
            <p className={styles.paperLabel}><Mic size={15} aria-hidden="true" />{l.source}</p>
            <blockquote lang="de">{t.heroSource}</blockquote>
          </div>
          <div className={styles.connector}><ArrowDown size={18} aria-hidden="true" /></div>
          <div className={styles.heroDraft}>
            <p className={styles.paperLabel}><span className={styles.dot} aria-hidden="true" />{l.draft}</p>
            <dl lang="de"><dt>{t.heroResult[0]}</dt><dd>{t.heroResult[1]}</dd></dl>
            <div className={styles.heroQuestion}><span>{l.open}</span><p>{t.heroOpen}</p></div>
          </div>
        </figure>
      </section>

      <section className={`${styles.frame} ${styles.benefits}`} aria-labelledby="benefit-title">
        <h2 id="benefit-title">{t.benefitTitle}</h2>
        <div className={styles.benefitGrid}>{t.benefits.map(([title, text], index) => <article key={title}><span className={styles.number}>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className={styles.workflow} aria-labelledby="workflow-title">
        <div className={`${styles.frame} ${styles.workflowLayout}`}>
          <div><p className={styles.eyebrow}>{t.eyebrow}</p><h2 id="workflow-title">{l.process}</h2><p className={styles.sectionIntro}>{t.workflowIntro}</p></div>
          <ol className={styles.steps}>{t.steps.map(([title, text], index) => <li key={title}><span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        </div>
      </section>

      <section id="beispiel" className={`${styles.frame} ${styles.example}`} aria-labelledby="example-title">
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>{l.exampleLabel}</p><h2 id="example-title">{t.exampleTitle}</h2><p>{t.exampleIntro}</p></div>
        <div className={styles.exampleLayout}>
          <figure className={styles.sourcePanel}><figcaption className={styles.paperLabel}><Mic size={16} aria-hidden="true" />{l.fullSource}</figcaption><blockquote lang="de">{t.source}</blockquote><p className={styles.smallNote}>{l.sourceNote}</p></figure>
          <article className={styles.document} aria-labelledby="draft-title"><p className={styles.paperLabel}>{l.fullDraft}</p><div className={styles.documentHeading}><h3 id="draft-title">{t.draftTitle}</h3><span>{locale === "de" ? "Ungeprüft" : "Unreviewed"}</span></div><dl lang="de">{t.draft.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl><aside className={styles.openQuestion}><p className={styles.paperLabel}>{l.open}</p><p className={styles.question}>{t.question}</p><p>{t.questionNote}</p></aside></article>
        </div>
        <div className={styles.structure}><div><h3>{t.structureTitle}</h3><p>{t.structureText}</p></div>{t.themes && <ol className={styles.themes}>{t.themes.map((theme, index) => <li key={theme}><span aria-hidden="true">0{index + 1}</span>{theme}</li>)}</ol>}</div>
      </section>

      <section className={`${styles.frame} ${styles.limits}`} aria-labelledby="limits-title"><h2 id="limits-title">{t.limitTitle}</h2><div>{t.limits.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}<Link className={styles.textLink} href={locale === "de" ? "/datenschutz" : "/en/privacy"}>{l.privacy}<ArrowRight size={16} aria-hidden="true" /></Link></div></section>

      <section className={`${styles.frame} ${styles.faq}`} aria-labelledby="faq-title"><h2 id="faq-title">{l.faq}</h2><div>{t.faq.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={19} className={styles.faqIcon} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>

      <aside className={`${styles.frame} ${styles.related}`} aria-labelledby="related-title"><p className={styles.eyebrow}>{l.related}</p><div><div><h2 id="related-title">{t.relatedTitle}</h2><p>{t.relatedText}</p></div><Link href={relatedHref} className={styles.textLink}>{kind === "sis" ? l.handover : l.sis}<ArrowRight size={18} aria-hidden="true" /></Link></div></aside>

      <section className={`${styles.frame} ${styles.closing}`} aria-labelledby="closing-title"><div className={styles.closingPanel}><div><p className={styles.eyebrow}>Quinn · {locale === "de" ? "Für Ihr Team" : "For your team"}</p><h2 id="closing-title">{t.closing}</h2><p>{t.closingText}</p></div>{demo}</div></section>
    </main>
    <SiteFooter locale={locale} />
  </div>;
}
