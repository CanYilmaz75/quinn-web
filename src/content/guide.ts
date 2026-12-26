import type { Route } from "next";

import { siteUrl } from "@/content/public-site";

export type GuideSection = {
  heading: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
  steps?: readonly string[];
  table?: { head: readonly [string, string]; rows: ReadonlyArray<readonly [string, string]> };
  example?: { source: string; draft: ReadonlyArray<readonly [string, string]>; open: string };
};

export type GuideArticle = {
  slug: string;
  topic: "Pflege" | "Medizin" | "Einführung & Recht";
  /** Shown in search results, so keep it below about 60 characters. */
  metaTitle: string;
  description: string;
  title: string;
  /** Direct answer to the search question; shown first on the page. */
  answer: string;
  sections: readonly GuideSection[];
  faq: ReadonlyArray<readonly [string, string]>;
  product: { label: string; text: string; href: Route };
  demoHref: Route;
  related: readonly string[];
  sources: ReadonlyArray<readonly [string, string]>;
  published: string;
  updated: string;
};

const date = { published: "2026-12-26", updated: "2026-12-26" };
const careDemo = "/demo-buchen?segment=care" as Route;
const medicineDemo = "/demo-buchen?segment=medicine" as Route;

const einstep = [
  "EinSTEP: Informations- und Schulungsunterlagen zum Strukturmodell, Version 3.1 (PDF)",
  "https://www.vdab.de/fileadmin/Wissensplattform/Bund/Empfehlungen-Beschluesse/EinSTEP/EinSTEP-Information-_und_Schulungsunterlagen_3.1.pdf"
] as const;
const sgb113 = ["§ 113 SGB XI: Maßstäbe und Grundsätze zur Pflegequalität", "https://www.gesetze-im-internet.de/sgb_11/__113.html"] as const;
const stgb201 = ["§ 201 StGB: Verletzung der Vertraulichkeit des Wortes", "https://www.gesetze-im-internet.de/stgb/__201.html"] as const;
const stgb203 = ["§ 203 StGB: Verletzung von Privatgeheimnissen", "https://www.gesetze-im-internet.de/stgb/__203.html"] as const;
const bgb630f = ["§ 630f BGB: Dokumentation der Behandlung", "https://www.gesetze-im-internet.de/bgb/__630f.html"] as const;
const gdpr35 = ["Art. 35 DSGVO: Datenschutz-Folgenabschätzung", "https://dsgvo-gesetz.de/art-35-dsgvo/"] as const;
const aiLiteracy = ["EU-Kommission: Fragen und Antworten zur KI-Kompetenz", "https://digital-strategy.ec.europa.eu/de/faqs/ai-literacy-questions-answers"] as const;

export const guideArticles: readonly GuideArticle[] = [
  {
    slug: "ki-pflegedokumentation",
    topic: "Pflege",
    metaTitle: "KI in der Pflegedokumentation: Nutzen und Grenzen",
    description: "Was KI in der Pflegedokumentation heute kann, wo ihre Grenzen liegen und woran Einrichtungen eine sinnvolle Lösung erkennen. Mit Beispiel und Checkliste.",
    title: "KI in der Pflegedokumentation: Was sie kann und was bei Ihnen bleibt",
    answer: "KI kann Gesprochenes in Text umwandeln, Angaben ordnen und fehlende Informationen sichtbar machen. Sie kann nicht beobachten, nicht einschätzen und keine Verantwortung übernehmen. Sinnvoll ist sie deshalb als Entwurfshilfe: Die KI bereitet vor, eine Pflegefachperson prüft und entscheidet, was in die Akte kommt.",
    sections: [
      {
        heading: "Wobei KI in der Pflegedokumentation hilft",
        paragraphs: [
          "Dokumentation kostet nicht nur beim Tippen Zeit. Aufwendig ist vor allem das Übersetzen: aus einer Situation im Bewohnerzimmer einen sachlichen, verständlichen Eintrag zu machen. Genau an dieser Stelle können Sprachmodelle unterstützen."
        ],
        list: [
          "Sprache in Text umwandeln, zum Beispiel nach einem Aufnahmegespräch",
          "Angaben den passenden Abschnitten zuordnen, etwa Beobachtung, Maßnahme und Reaktion",
          "umgangssprachliche Notizen sachlich formulieren",
          "Angaben aus einer anderen Sprache auf Deutsch vorbereiten",
          "auf Lücken hinweisen, zum Beispiel eine Maßnahme ohne dokumentierte Reaktion"
        ]
      },
      {
        heading: "Was KI nicht leisten kann",
        paragraphs: [
          "Eine KI kennt nur, was gesagt oder geschrieben wurde. Sie sieht nicht, dass jemand blasser ist als gestern. Außerdem können Sprachmodelle Sätze erzeugen, die plausibel klingen und trotzdem nicht stimmen. In der Pflege ist das besonders heikel, weil andere Personen auf Grundlage des Eintrags weiterarbeiten.",
          "Auch das Projektbüro EinSTEP, das die Einführung des Strukturmodells begleitet, beschreibt KI als Werkzeug zur Stärkung der Fachlichkeit und nicht als deren Ersatz. Ob eine Information in das Dokumentationssystem übernommen wird, soll immer der fachlichen Beurteilung durch die Pflegenden vorbehalten bleiben."
        ]
      },
      {
        heading: "Ein Beispiel aus dem Alltag",
        paragraphs: ["Das folgende Beispiel ist erfunden. Es zeigt, worauf es ankommt: Der Entwurf ordnet nur, was gesagt wurde, und lässt Unbekanntes offen."],
        example: {
          source: "Herr K. wollte heute Mittag nicht aufstehen. Er meinte, das Knie tut weh. Ich habe ihm das Essen ans Bett gebracht.",
          draft: [
            ["Beobachtung", "Herr K. ist zum Mittagessen nicht aufgestanden."],
            ["Angabe des Bewohners", "Er gibt Schmerzen im Knie an."],
            ["Maßnahme", "Mittagessen ans Bett gebracht."],
            ["Reaktion", "Nicht dokumentiert."]
          ],
          open: "Wie stark sind die Schmerzen, seit wann bestehen sie und wer wurde informiert?"
        }
      },
      {
        heading: "Checkliste: Woran Sie eine brauchbare Lösung erkennen",
        list: [
          "Der Entwurf ist klar als Entwurf gekennzeichnet und lässt sich vollständig bearbeiten.",
          "Aussagen der pflegebedürftigen Person und Beobachtungen bleiben unterscheidbar.",
          "Fehlende Angaben werden als offen angezeigt und nicht aufgefüllt.",
          "Es ist geregelt, wer prüft und freigibt.",
          "Ihr Pflegesystem bleibt die führende Akte.",
          "Vertrag, Speicherorte, Löschfristen und Unterauftragnehmer sind vor dem Start geklärt."
        ]
      },
      {
        heading: "Wo Sie am besten anfangen",
        paragraphs: [
          "Starten Sie mit einem einzigen Ablauf, der häufig vorkommt und viel Schreibarbeit verursacht. In stationären Einrichtungen ist das oft die Aufnahme mit der SIS, in anderen Teams der Pflegebericht oder die Übergabe. Vergleichen Sie dann ehrlich: Wie lange dauert der Eintrag einschließlich Prüfung, und wie viel mussten Sie korrigieren?"
        ]
      }
    ],
    faq: [
      ["Darf KI Pflegedokumentation schreiben?", "Eine KI kann Entwürfe vorbereiten. Fachlich verantwortlich bleibt die Person, die den Eintrag prüft und übernimmt. Ob ein konkretes Werkzeug in Ihrer Einrichtung eingesetzt werden darf, hängt unter anderem von Datenschutz, Verträgen und internen Regelungen ab."],
      ["Ersetzt KI unsere Pflegesoftware?", "Nein. Eine Entwurfshilfe arbeitet vor dem Pflegesystem. Die führende Akte bleibt dort, wo sie heute ist."],
      ["Wie viel Zeit spart KI bei der Dokumentation?", "Das hängt vom Ablauf, vom Team und vom Prüfaufwand ab. Verlassen Sie sich nicht auf pauschale Prozentwerte, sondern messen Sie die Zeit einschließlich Prüfung und Korrektur in einem begrenzten Test."]
    ],
    product: { label: "KI-Dokumentation für die Pflege mit Quinn", text: "Quinn macht aus Gesprächen und Notizen prüfbare Entwürfe. Sie prüfen und übernehmen den Text selbst in Ihr Pflegesystem.", href: "/loesungen/pflege" as Route },
    demoHref: careDemo,
    related: ["sis-schreiben", "ki-entwuerfe-pruefen", "datenschutz-ki-pflegedokumentation"],
    sources: [einstep, sgb113],
    ...date
  },
  {
    slug: "sis-schreiben",
    topic: "Pflege",
    metaTitle: "SIS schreiben: Themenfelder, Beispiele und KI-Hilfe",
    description: "SIS schreiben leicht gemacht: Aufbau, sechs Themenfelder, Leitfragen und Formulierungsbeispiele. Und wo KI beim Aufnahmegespräch helfen kann.",
    title: "SIS schreiben: Aufbau, Themenfelder und Beispiele",
    answer: "Die Strukturierte Informationssammlung (SIS®) ist der Einstieg in den Pflegeprozess nach dem Strukturmodell. Sie beginnt mit der Sicht der pflegebedürftigen Person im Originalton, ordnet die fachliche Einschätzung in sechs Themenfelder und schließt mit einer Matrix zu pflegerelevanten Risiken. Ausgefüllt wird sie von geschulten Pflegefachpersonen.",
    sections: [
      {
        heading: "Wo die SIS im Strukturmodell steht",
        paragraphs: ["Das Strukturmodell besteht aus vier Elementen. Die SIS ist das erste, alle weiteren bauen darauf auf."],
        steps: ["Strukturierte Informationssammlung (SIS®)", "Individueller Maßnahmenplan", "Berichteblatt", "Evaluation"]
      },
      {
        heading: "Die sechs Themenfelder der SIS",
        paragraphs: ["Fünf Themenfelder sind in allen Versorgungsformen gleich. Das sechste unterscheidet sich je nach Bereich."],
        table: {
          head: ["Themenfeld", "Mögliche Gesprächsfrage"],
          rows: [
            ["1. Kognitive und kommunikative Fähigkeiten", "Was hilft Ihnen, sich hier zurechtzufinden?"],
            ["2. Mobilität und Beweglichkeit", "Welche Wege gehen Sie gern allein, bei welchen möchten Sie Begleitung?"],
            ["3. Krankheitsbezogene Anforderungen und Belastungen", "Was belastet Sie im Alltag gerade am meisten?"],
            ["4. Selbstversorgung", "Wie sieht Ihr Morgen aus, wenn er gut läuft?"],
            ["5. Leben in sozialen Beziehungen", "Wer ist Ihnen wichtig, und was machen Sie gern gemeinsam?"],
            ["6. Haushaltsführung (ambulant) oder Wohnen/Häuslichkeit (vollstationär)", "Was brauchen Sie, damit Sie sich zu Hause fühlen?"]
          ]
        }
      },
      {
        heading: "Originalton nicht in Fachsprache übersetzen",
        paragraphs: [
          "Im Feld B kommt die pflegebedürftige Person selbst zu Wort. Die EinSTEP-Unterlagen sind hier eindeutig: Ihre Äußerungen werden im Originalton festgehalten und nicht mit Fachvokabular versehen. Das ist auch für den Einsatz von KI wichtig. Ein Werkzeug, das jede Aussage glättet, verfälscht genau diesen Teil der SIS."
        ],
        table: {
          head: ["Besser vermeiden", "Besser so"],
          rows: [
            ["Bewohnerin ist sturzgefährdet und ängstlich.", "„Seit ich im Bad gefallen bin, gehe ich da nicht mehr allein hin.“"],
            ["Bewohner hat Ein- und Durchschlafstörungen.", "„Nachts liege ich wach und höre die Uhr.“"]
          ]
        }
      },
      {
        heading: "Beispiel: Vom Gespräch zum Themenfeld",
        paragraphs: ["Ein Wunsch ist noch kein festgestellter Hilfebedarf. Das erfundene Beispiel zeigt, wie sich beides trennen lässt."],
        example: {
          source: "Zum Einkaufen gehe ich nicht mehr. Meine Tochter bringt mir samstags alles. Kochen tue ich noch selbst, aber nur kleine Sachen.",
          draft: [
            ["Originalton", "„Kochen tue ich noch selbst, aber nur kleine Sachen.“"],
            ["Haushaltsführung", "Tochter übernimmt nach Angabe der Kundin samstags den Einkauf. Kleine Mahlzeiten bereitet sie nach eigener Angabe selbst zu."],
            ["Nicht erhoben", "Sicherheit im Umgang mit dem Herd, Unterstützung bei Abwesenheit der Tochter."]
          ],
          open: "Wer kauft ein, wenn die Tochter verhindert ist?"
        }
      },
      {
        heading: "Häufige Fehler beim Ausfüllen",
        list: [
          "Die Themenfelder werden wie ein Fragebogen abgearbeitet, statt ein Gespräch zu führen.",
          "Dieselbe Information steht in mehreren Themenfeldern.",
          "Ressourcen fehlen, nur Defizite sind beschrieben.",
          "In der Matrix wird ein Risiko angekreuzt, das in den Themenfeldern nicht begründet ist.",
          "Die SIS wird geschrieben, aber der Maßnahmenplan greift sie nicht auf."
        ]
      },
      {
        heading: "Wo KI bei der SIS helfen kann",
        paragraphs: [
          "KI kann das Aufnahmegespräch verschriftlichen und die Angaben den Themenfeldern zuordnen. So müssen Sie im Gespräch weniger mitschreiben. Die fachliche Einschätzung, die Risikomatrix und die Entscheidung über Maßnahmen bleiben Aufgabe der Pflegefachperson."
        ]
      }
    ],
    faq: [
      ["Wer darf die SIS ausfüllen?", "Laut EinSTEP kann das Konzept der SIS nur von darin geschulten Pflegefachkräften angewandt werden."],
      ["Welche Risiken stehen in der Matrix der SIS?", "Im Mittelpunkt stehen Dekubitus, Sturz, Inkontinenz, Schmerz und Ernährung. Weitere individuelle Risiken können ergänzt werden."],
      ["Wie lang sollte eine SIS sein?", "Es gibt keine feste Länge. Entscheidend ist, dass sie die Situation verständlich beschreibt und der Maßnahmenplan sich daraus ableiten lässt."]
    ],
    product: { label: "SIS-Aufnahme mit Quinn vorbereiten", text: "Quinn ordnet Angaben aus dem Aufnahmegespräch den Themenfeldern zu und zeigt, was noch offen ist.", href: "/anwendungen/sis-aufnahme" as Route },
    demoHref: "/demo-buchen?intent=sis&segment=care" as Route,
    related: ["ki-pflegedokumentation", "ambulante-pflegedokumentation", "pflegebericht-schreiben"],
    sources: [einstep, ["EinSTEP: Die Elemente des Strukturmodells", "https://www.ein-step.de/strukturen"]],
    ...date
  },
  {
    slug: "pflegebericht-schreiben",
    topic: "Pflege",
    metaTitle: "Pflegebericht schreiben: Formulierungen und Beispiele",
    description: "Pflegebericht schreiben mit klaren Formulierungen: Beispiele für neutrale Einträge, typische Fehler, eine einfache Struktur und Tipps für den Alltag.",
    title: "Pflegebericht schreiben: neutrale Formulierungen mit Beispielen",
    answer: "Ein guter Pflegebericht beschreibt, was beobachtet, gesagt und getan wurde und wie die Person reagiert hat. Er bewertet nicht. Eine einfache Reihenfolge hilft: Anlass, Beobachtung, Aussage der Person, Maßnahme, Reaktion, weiteres Vorgehen.",
    sections: [
      {
        heading: "Was in den Pflegebericht gehört",
        paragraphs: [
          "Nach dem Strukturmodell muss nicht jede wiederkehrende Routine täglich neu beschrieben werden, wenn die Voraussetzungen dafür erfüllt sind. Umso wichtiger sind die Einträge, die etwas Besonderes festhalten."
        ],
        list: [
          "Veränderungen gegenüber dem bisherigen Zustand",
          "Abweichungen vom Maßnahmenplan und deren Grund",
          "besondere Ereignisse, zum Beispiel ein Sturz",
          "Reaktionen auf Maßnahmen",
          "Informationen an Ärztinnen, Ärzte oder Angehörige und deren Rückmeldung"
        ]
      },
      {
        heading: "Formulierungshilfe: beschreiben statt bewerten",
        table: {
          head: ["Wertend oder unklar", "Beobachtend und konkret"],
          rows: [
            ["Bewohner war aggressiv.", "Herr M. schlug beim Waschen zweimal gegen den Arm der Pflegekraft und rief: „Lass mich!“"],
            ["Hat schlecht gegessen.", "Hat beim Mittagessen drei Löffel Suppe gegessen und den Hauptgang abgelehnt."],
            ["Bewohnerin ist verwirrt.", "Frau S. fragte innerhalb einer Stunde viermal nach der Uhrzeit und suchte ihr früheres Zuhause."],
            ["Schlief gut.", "Bei den Kontrollen um 23, 2 und 5 Uhr schlafend angetroffen."],
            ["Wunde sieht besser aus.", "Wundrand reizlos, kein Exsudat auf der Kompresse sichtbar."]
          ]
        }
      },
      {
        heading: "Eine Struktur, die immer passt",
        steps: [
          "Anlass: Warum schreibe ich diesen Eintrag?",
          "Beobachtung: Was habe ich gesehen, gehört oder gemessen?",
          "Angabe der Person: Was hat sie selbst gesagt?",
          "Maßnahme: Was wurde tatsächlich getan?",
          "Reaktion: Was hat sich danach gezeigt?",
          "Weiteres Vorgehen: Wer macht was, bis wann?"
        ]
      },
      {
        heading: "Beispiel für einen vollständigen Eintrag",
        paragraphs: ["Der Fall ist erfunden. Achten Sie darauf, wie der Entwurf mit der fehlenden Information umgeht."],
        example: {
          source: "Frau B. war beim Aufstehen wackelig, sie sagt ihr ist schwindelig. Hab sie wieder hingesetzt und Wasser gegeben. Nach zehn Minuten ging es besser.",
          draft: [
            ["Anlass", "Unsicherheit beim Aufstehen."],
            ["Beobachtung", "Frau B. war beim Aufstehen unsicher auf den Beinen."],
            ["Angabe der Bewohnerin", "Sie gibt Schwindel an."],
            ["Maßnahme", "Wieder hingesetzt, Wasser gegeben."],
            ["Reaktion", "Nach zehn Minuten gibt sie Besserung an."],
            ["Weiteres Vorgehen", "Nicht dokumentiert."]
          ],
          open: "Wurden Vitalwerte gemessen, und wurde jemand informiert?"
        }
      },
      {
        heading: "Fünf Tipps für den Alltag",
        list: [
          "Schreiben Sie zeitnah, solange Einzelheiten noch präsent sind.",
          "Nennen Sie Mengen, Zeiten und Häufigkeiten statt „viel“ oder „oft“.",
          "Setzen Sie wörtliche Aussagen in Anführungszeichen.",
          "Verwenden Sie nur Abkürzungen, die in Ihrer Einrichtung festgelegt sind.",
          "Lesen Sie den Eintrag einmal so, als hätten Sie die Situation nicht erlebt."
        ]
      },
      {
        heading: "Pflegeberichte mit KI vorbereiten",
        paragraphs: [
          "Wenn Sie eine Situation kurz einsprechen, kann KI daraus einen gegliederten Entwurf machen. Prüfen Sie dabei besonders Zahlen, Namen, Verneinungen und Seitenangaben. Ein vergessenes „nicht“ verändert den ganzen Eintrag."
        ]
      }
    ],
    faq: [
      ["Muss jeden Tag ein Pflegebericht geschrieben werden?", "Nach dem Strukturmodell liegt der Schwerpunkt auf Abweichungen und besonderen Ereignissen. Was bei Ihnen gilt, regeln die internen Vorgaben Ihrer Einrichtung und gegebenenfalls vertragliche Anforderungen."],
      ["Darf man im Pflegebericht Vermutungen schreiben?", "Trennen Sie Beobachtung und Einschätzung klar. Eine fachliche Einschätzung sollte als solche erkennbar sein und sich auf beschriebene Beobachtungen stützen."],
      ["Welche Zeitform verwendet man?", "Üblich ist die Vergangenheit für abgeschlossene Ereignisse und die Gegenwart für anhaltende Zustände. Wichtiger als die Zeitform sind konkrete Zeitangaben."]
    ],
    product: { label: "Pflegeprotokolle mit Quinn vorbereiten", text: "Kurz einsprechen, gegliederten Entwurf erhalten, prüfen und selbst ins Pflegesystem übernehmen.", href: "/anwendungen/sprachdokumentation-pflege" as Route },
    demoHref: careDemo,
    related: ["pflegedokumentation-per-sprache", "schichtuebergabe-pflege", "ki-entwuerfe-pruefen"],
    sources: [einstep],
    ...date
  },
  {
    slug: "pflegedokumentation-per-sprache",
    topic: "Pflege",
    metaTitle: "Pflegedokumentation per Sprache: Tipps für die Praxis",
    description: "Pflegedokumentation per Sprache: So diktieren Sie verständliche Einträge, vermeiden Fehler bei der Erkennung und schützen vertrauliche Gespräche.",
    title: "Pflegedokumentation per Sprache: So diktieren Sie gute Einträge",
    answer: "Sprechen geht meist schneller als Tippen, ein gutes Diktat braucht aber Struktur. Sagen Sie zuerst, um wen und um welchen Anlass es geht, dann Beobachtung, Maßnahme und Reaktion. Nennen Sie Zahlen langsam und lesen Sie den Text vor der Übernahme immer gegen.",
    sections: [
      {
        heading: "Diktat, Transkript oder Entwurf: der Unterschied",
        table: {
          head: ["Verfahren", "Was Sie bekommen"],
          rows: [
            ["Diktat", "Ihre Worte als Text, meist Satz für Satz"],
            ["Transkript", "ein ganzes Gespräch als Text, auch mit Nebensätzen und Abschweifungen"],
            ["Entwurf", "die Angaben nach Abschnitten geordnet und sachlich formuliert"]
          ]
        },
        paragraphs: ["Für die Akte ist ein Transkript selten geeignet. Es ist lang und enthält vieles, was nicht in die Dokumentation gehört. Ein Entwurf spart hier Arbeit, muss aber genauer geprüft werden, weil Inhalte umformuliert wurden."]
      },
      {
        heading: "So sprechen Sie einen guten Eintrag ein",
        steps: [
          "Suchen Sie einen Ort, an dem niemand mithören kann.",
          "Nennen Sie Anlass und Uhrzeit.",
          "Beschreiben Sie, was Sie beobachtet haben.",
          "Kennzeichnen Sie Aussagen: „Sie sagt, dass …“",
          "Nennen Sie, was Sie getan haben und was danach passiert ist.",
          "Sagen Sie offen, was Sie nicht wissen."
        ]
      },
      {
        heading: "Beispiel: ein Diktat und der Entwurf dazu",
        paragraphs: ["Erfundener Fall nach einem Nachtdienst. Das Diktat ist kurz, nennt aber Zeit, Beobachtung und Maßnahme."],
        example: {
          source: "Anlass ist die Nachtkontrolle um zwei Uhr. Frau R. saß auf der Bettkante, das Licht war an. Sie sagt, sie sucht ihre Brille. Ich habe die Brille auf dem Nachttisch gezeigt. Danach hat sie sich wieder hingelegt. Ob sie vorher schon länger wach war, weiß ich nicht.",
          draft: [
            ["Anlass", "Nachtkontrolle um 2 Uhr."],
            ["Beobachtung", "Frau R. saß bei eingeschaltetem Licht auf der Bettkante."],
            ["Angabe der Bewohnerin", "Sie suche ihre Brille."],
            ["Maßnahme", "Brille auf dem Nachttisch gezeigt."],
            ["Reaktion", "Frau R. hat sich wieder hingelegt."]
          ],
          open: "Seit wann war Frau R. wach?"
        }
      },
      {
        heading: "Typische Erkennungsfehler",
        list: [
          "Verneinungen gehen verloren: „keine Schmerzen“ wird zu „Schmerzen“.",
          "Zahlen werden verwechselt, zum Beispiel fünfzehn und fünfzig.",
          "Medikamentennamen und Eigennamen werden falsch geschrieben.",
          "Links und rechts werden vertauscht.",
          "Dialekt, Hintergrundgeräusche oder mehrere Stimmen verschlechtern das Ergebnis."
        ],
        paragraphs: ["Prüfen Sie diese fünf Punkte zuerst. Dort haben Fehler die größten Folgen."]
      },
      {
        heading: "Gespräche aufnehmen: erst klären, dann starten",
        paragraphs: [
          "Eine eigene Notiz einzusprechen ist etwas anderes, als ein Gespräch mitzuschneiden. Wer das nicht öffentlich gesprochene Wort einer anderen Person unbefugt aufnimmt, kann sich nach § 201 StGB strafbar machen. Klären Sie deshalb vorab die Einwilligung aller Beteiligten und wer sie bei einer rechtlichen Betreuung erteilen kann. Erklären Sie verständlich, wofür die Aufnahme genutzt und wann sie gelöscht wird."
        ]
      },
      {
        heading: "So führen Sie Spracheingabe im Team ein",
        list: [
          "Beginnen Sie mit wenigen Freiwilligen und einem festen Anlass.",
          "Üben Sie mit erfundenen Fällen, bevor echte Daten verwendet werden.",
          "Legen Sie fest, wo gesprochen werden darf und wo nicht.",
          "Sammeln Sie typische Fehler und besprechen Sie sie gemeinsam.",
          "Halten Sie einen Weg ohne Sprache offen, falls Technik oder Situation es erfordern."
        ]
      }
    ],
    faq: [
      ["Funktioniert Spracherkennung auch mit Akzent?", "Das ist je nach System und Aufnahme unterschiedlich. Testen Sie mit den Kolleginnen und Kollegen, die es später nutzen, und nicht nur mit einer Person."],
      ["Braucht man für die Aufnahme eine Einwilligung?", "Bei Gesprächen mit anderen Personen sollten Sie die Einwilligung vorher klären und dokumentieren. Lassen Sie den Ablauf von Ihrer oder Ihrem Datenschutzbeauftragten prüfen."],
      ["Ist Sprachdokumentation schneller?", "Beim Erfassen häufig ja. Entscheidend ist die Gesamtzeit einschließlich Prüfung und Korrektur."]
    ],
    product: { label: "Sprachdokumentation mit Quinn", text: "Aus gesprochenen Angaben entsteht ein gegliederter Entwurf mit offenen Punkten, den Sie vor der Übernahme prüfen.", href: "/anwendungen/sprachdokumentation-pflege" as Route },
    demoHref: careDemo,
    related: ["pflegebericht-schreiben", "mehrsprachige-pflegedokumentation", "datenschutz-ki-pflegedokumentation"],
    sources: [stgb201, einstep],
    ...date
  },
  {
    slug: "schichtuebergabe-pflege",
    topic: "Pflege",
    metaTitle: "Schichtübergabe in der Pflege: Ablauf und Checkliste",
    description: "Schichtübergabe in der Pflege strukturieren: Ablauf, SBAR-Schema mit Beispiel, Checkliste und Tipps, damit offene Punkte nicht verloren gehen.",
    title: "Schichtübergabe in der Pflege: Struktur, SBAR und Checkliste",
    answer: "Eine gute Schichtübergabe beantwortet drei Fragen: Was hat sich verändert, was ist noch offen und wer kümmert sich darum? Eine feste Reihenfolge wie das SBAR-Schema hilft, nichts Wichtiges zu vergessen und Nebensächliches wegzulassen.",
    sections: [
      {
        heading: "Das SBAR-Schema einfach erklärt",
        paragraphs: ["SBAR gibt eine feste Reihenfolge vor. Bekannt ist das Schema vor allem aus der Akutversorgung, wo es auch die Deutsche Gesellschaft für Anästhesiologie und Intensivmedizin empfiehlt. Die Reihenfolge lässt sich gut auf andere Bereiche übertragen."],
        table: {
          head: ["Schritt", "Beispiel (erfunden)"],
          rows: [
            ["S – Situation", "Frau L., Zimmer 12, hat heute deutlich weniger getrunken als sonst."],
            ["B – Hintergrund", "Seit gestern Durchfall, bekommt ein Entwässerungsmittel."],
            ["A – Einschätzung", "Ich mache mir Sorgen, dass sie austrocknet. Sie wirkt müder als gestern."],
            ["R – Empfehlung", "Bitte Trinkmenge weiter erfassen. Hausarztpraxis ist informiert, Rückruf steht aus."]
          ]
        }
      },
      {
        heading: "Was in die Übergabe gehört",
        list: [
          "Veränderungen seit der letzten Schicht",
          "besondere Ereignisse und getroffene Maßnahmen",
          "offene Aufgaben mit zuständiger Person",
          "ausstehende Rückmeldungen, zum Beispiel aus der Arztpraxis",
          "neue Wünsche oder Absprachen mit Bewohnern und Angehörigen"
        ],
        paragraphs: ["Was unverändert ist und im Maßnahmenplan steht, muss nicht noch einmal vorgelesen werden."]
      },
      {
        heading: "So läuft die Übergabe ab",
        steps: [
          "Vorbereiten: Notizen ordnen und offene Punkte markieren.",
          "Priorisieren: Mit den Personen beginnen, bei denen sich etwas verändert hat.",
          "Übergeben: kurz, in fester Reihenfolge, ohne Wertungen.",
          "Rückfragen: Die übernehmende Person wiederholt die wichtigsten Punkte.",
          "Dokumentieren: Was relevant ist, steht auch in der Akte und nicht nur auf einem Zettel."
        ]
      },
      {
        heading: "Checkliste für die nächste Übergabe",
        list: [
          "Habe ich zuerst die Personen genannt, bei denen sich etwas verändert hat?",
          "Ist klar, was ich beobachtet und was ich nur vermutet habe?",
          "Hat jede offene Aufgabe einen Namen und einen Zeitpunkt?",
          "Weiß die nächste Schicht, auf welche Rückmeldung sie warten muss?",
          "Steht alles Relevante auch in der Pflegedokumentation?"
        ],
        paragraphs: ["Hängen Sie die Liste dort auf, wo die Übergabe stattfindet. Nach einigen Wochen können Sie im Team besprechen, welcher Punkt am häufigsten fehlt, und gezielt daran arbeiten."]
      },
      {
        heading: "Warum Informationen verloren gehen",
        list: [
          "Es gibt keine feste Reihenfolge, jede Person übergibt anders.",
          "Störungen durch Telefon oder Klingel unterbrechen den Ablauf.",
          "Vermutungen werden wie Tatsachen weitergegeben.",
          "Offene Aufgaben werden genannt, aber niemandem zugeordnet."
        ]
      },
      {
        heading: "Übergabenotizen mit KI vorbereiten",
        paragraphs: ["KI kann eingesprochene Notizen in Beobachtung, Aussage, Maßnahme und offene Punkte gliedern. Sie weiß aber nicht, was auf der Station sonst noch passiert ist. Das Gespräch im Team ersetzt sie deshalb nicht."],
        example: {
          source: "Herr D. hat den Verband abgemacht, ich hab neu verbunden. Er sagt es juckt. Die Wundexpertin weiß noch nichts.",
          draft: [
            ["Beobachtung", "Herr D. hat den Verband entfernt."],
            ["Angabe des Bewohners", "Er gibt Juckreiz an."],
            ["Maßnahme", "Verband erneuert."],
            ["Offene Aufgabe", "Wundexpertin ist noch nicht informiert."]
          ],
          open: "Wie sah die Haut unter dem Verband aus, und wer informiert die Wundexpertin?"
        }
      }
    ],
    faq: [
      ["Wie lange sollte eine Schichtübergabe dauern?", "Das hängt von Bereich und Zahl der Personen ab. Hilfreicher als eine Zeitvorgabe ist eine klare Reihenfolge, bei der Veränderungen zuerst kommen."],
      ["Ist die mündliche Übergabe ein Ersatz für die Dokumentation?", "Nein. Relevante Informationen gehören zusätzlich in die Pflegedokumentation, damit sie später nachvollziehbar sind."],
      ["Was bedeutet ISBAR?", "Das zusätzliche I steht für Identifikation: Zuerst wird genannt, wer spricht und um wen es geht."]
    ],
    product: { label: "Schichtübergabe mit Quinn vorbereiten", text: "Quinn gliedert Ihre gesprochenen Notizen zu einem prüfbaren Übergabeprotokoll mit sichtbaren offenen Punkten.", href: "/anwendungen/schichtuebergabe" as Route },
    demoHref: "/demo-buchen?intent=handover&segment=care" as Route,
    related: ["pflegebericht-schreiben", "pflegedokumentation-per-sprache", "ki-pflegedokumentation"],
    sources: [
      ["Strukturierte Patientenübergabe in Hochrisikobereichen, Übersichtsarbeit (PMC)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9974695/"],
      ["Schichtübergabe ohne Informationsverlust gestalten, Pflegezeitschrift", "https://link.springer.com/article/10.1007/s41906-022-1991-4"]
    ],
    ...date
  },
  {
    slug: "beratungseinsatz-37-3-dokumentieren",
    topic: "Pflege",
    metaTitle: "Beratungseinsatz § 37.3 SGB XI richtig dokumentieren",
    description: "Beratungseinsatz nach § 37 Abs. 3 SGB XI: neue Fristen seit 2026, was dokumentiert wird, Einwilligung zur Weitergabe und Tipps für das Beratungsgespräch.",
    title: "Beratungseinsatz nach § 37 Abs. 3 SGB XI dokumentieren",
    answer: "Wer Pflegegeld bezieht und Pflegegrad 2 bis 5 hat, muss einmal pro Halbjahr eine Beratung in der eigenen Häuslichkeit abrufen. Seit 2026 gilt das auch für Pflegegrad 4 und 5. Der Einsatz wird der Pflegekasse bestätigt. Erkenntnisse aus dem Gespräch gehen nur mit Einwilligung der pflegebedürftigen Person an die Kasse.",
    sections: [
      {
        heading: "Fristen seit 2026 im Überblick",
        table: {
          head: ["Situation", "Beratung nach § 37 Abs. 3 SGB XI"],
          rows: [
            ["Pflegegrad 2 bis 5 mit Pflegegeld", "Pflicht, einmal pro Halbjahr"],
            ["Pflegegrad 4 und 5", "auf Wunsch zusätzlich vierteljährlich möglich"],
            ["Pflegegrad 1", "freiwillig, einmal pro Halbjahr"],
            ["Pflegesachleistung durch einen ambulanten Dienst", "freiwillig, einmal pro Halbjahr"]
          ]
        },
        paragraphs: ["Früher mussten Menschen mit Pflegegrad 4 und 5 die Beratung vierteljährlich abrufen. In vielen älteren Ratgebern und Vorlagen steht das noch so. Prüfen Sie deshalb Ihre Formulare und Erinnerungsschreiben."]
      },
      {
        heading: "Vor Ort oder per Video?",
        paragraphs: ["Die erste Beratung findet immer in der eigenen Häuslichkeit statt. Auf Wunsch der pflegebedürftigen Person kann danach jede zweite Beratung per Videokonferenz erfolgen. Diese Regelung ist derzeit bis zum 31. März 2027 befristet."]
      },
      {
        heading: "Was in die Dokumentation gehört",
        list: [
          "Datum, Ort oder Videoform und beteiligte Personen",
          "Sicht der pflegebedürftigen Person und der pflegenden Angehörigen",
          "Einschätzung der häuslichen Pflegesituation",
          "besprochene Hinweise und Empfehlungen, zum Beispiel Pflegekurse, Pflegestützpunkt oder Pflegeberatung nach § 7a",
          "Einwilligung oder fehlende Einwilligung zur Weitergabe der Erkenntnisse",
          "vereinbarte nächste Schritte"
        ],
        paragraphs: ["Für die Mitteilung an die Pflegekasse gibt es ein einheitliches Nachweisformular, das elektronisch übermittelt wird. Ihre interne Dokumentation ist davon getrennt."]
      },
      {
        heading: "Leitfragen für das Beratungsgespräch",
        steps: [
          "Was klappt zu Hause gut, was ist schwieriger geworden?",
          "Wer unterstützt, und wie geht es dieser Person?",
          "Gab es Stürze, Schmerzen oder Probleme mit der Haut?",
          "Welche Hilfsmittel werden genutzt, welche fehlen?",
          "Welche Entlastungsangebote sind bekannt und werden genutzt?"
        ]
      },
      {
        heading: "Wenn die Einwilligung zur Weitergabe fehlt",
        paragraphs: [
          "Die Durchführung des Einsatzes wird der Pflegekasse in jedem Fall bestätigt. Anders ist es mit den Erkenntnissen zur häuslichen Pflegesituation: Sie werden der Kasse nur mit Einwilligung der pflegebedürftigen Person mitgeteilt. Halten Sie deshalb fest, worüber Sie informiert haben und wie sich die Person entschieden hat. Ist aus Ihrer Sicht trotz fehlender Einwilligung eine weitergehende Beratung angezeigt, sieht das Gesetz eine Mitteilung dieser Einschätzung vor."
        ]
      },
      {
        heading: "Beispiel: Gespräch und Entwurf",
        example: {
          source: "Mein Mann schafft das Heben kaum noch, sein Rücken macht nicht mehr mit. Einen Kurs hat er nie gemacht. Der Badewannenlift steht noch im Keller.",
          draft: [
            ["Sicht der Kundin", "„Mein Mann schafft das Heben kaum noch.“"],
            ["Häusliche Situation", "Ehemann übernimmt Transfers und gibt laut Kundin Rückenbeschwerden an. Badewannenlift ist vorhanden, wird derzeit nicht genutzt."],
            ["Empfehlung", "Nicht dokumentiert."]
          ],
          open: "Wurde ein Pflegekurs nach § 45 SGB XI empfohlen, und wer baut den Lift ein?"
        },
        paragraphs: ["Der Fall ist erfunden. Der Entwurf zeigt nur, was gesagt wurde. Die Empfehlung ergänzt die Beratungsperson selbst."]
      }
    ],
    faq: [
      ["Was passiert, wenn die Beratung nicht abgerufen wird?", "Die Pflegekasse muss das Pflegegeld dann angemessen kürzen und im Wiederholungsfall entziehen. Betroffene sollten sich bei Fragen direkt an ihre Pflegekasse wenden."],
      ["Wer darf den Beratungseinsatz durchführen?", "Zugelassene Pflegedienste, anerkannte Beratungsstellen mit pflegefachlicher Kompetenz und in bestimmten Fällen von der Pflegekasse beauftragte Pflegefachpersonen."],
      ["Übermittelt Quinn den Nachweis an die Pflegekasse?", "Nein. Quinn hilft, das Gespräch als Entwurf zu dokumentieren. Nachweis und Übermittlung laufen über Ihr bestehendes System."]
    ],
    product: { label: "Quinn für die ambulante Pflege", text: "Beratungsgespräche einsprechen oder notieren und als prüfbaren Entwurf mit offenen Punkten weiterbearbeiten.", href: "/loesungen/ambulante-pflege" as Route },
    demoHref: careDemo,
    related: ["ambulante-pflegedokumentation", "sis-schreiben", "datenschutz-ki-pflegedokumentation"],
    sources: [
      ["§ 37 SGB XI: Pflegegeld für selbst beschaffte Pflegehilfen", "https://www.gesetze-im-internet.de/sgb_11/__37.html"],
      ["AOK: Beratungsbesuch nach § 37 Abs. 3 SGB XI", "https://aok.de/gp/pflegeberatung/grundlagen/beratungseinsatz"]
    ],
    ...date
  },
  {
    slug: "ambulante-pflegedokumentation",
    topic: "Pflege",
    metaTitle: "Ambulante Pflegedokumentation: Tipps für unterwegs",
    description: "Ambulante Pflegedokumentation zwischen zwei Einsätzen: was wichtig ist, wie Tourennotizen gelingen und wo KI-gestützte Entwürfe Pflegedienste entlasten.",
    title: "Ambulante Pflegedokumentation: gut dokumentieren zwischen zwei Einsätzen",
    answer: "In der ambulanten Pflege entsteht Dokumentation unter Zeitdruck, oft im Auto oder an der Haustür. Hilfreich sind kurze Notizen direkt nach dem Einsatz, eine feste Struktur und die klare Trennung von Leistungsnachweis und Pflegebericht.",
    sections: [
      {
        heading: "Was ambulant anders ist",
        list: [
          "Sie sehen nur einen Ausschnitt des Tages und sind auf Angaben der Kundin, des Kunden und der Angehörigen angewiesen.",
          "Zwischen den Einsätzen liegen Fahrten, dadurch gehen Einzelheiten schnell verloren.",
          "Mehrere Personen versorgen abwechselnd dieselbe Person und treffen sich selten.",
          "Die Wohnung selbst liefert wichtige Hinweise, etwa volle Medikamentenboxen oder einen leeren Kühlschrank."
        ]
      },
      {
        heading: "Leistungsnachweis und Pflegebericht sind zweierlei",
        table: {
          head: ["Leistungsnachweis", "Pflegebericht"],
          rows: [
            ["belegt, welche vereinbarte Leistung erbracht wurde", "beschreibt Veränderungen, Besonderheiten und Reaktionen"],
            ["Grundlage der Abrechnung", "Grundlage für die weitere Versorgung"],
            ["feste Leistungsbezeichnungen", "freier, sachlicher Text"]
          ]
        }
      },
      {
        heading: "Die SIS in der ambulanten Pflege",
        paragraphs: ["Das sechste Themenfeld heißt ambulant „Haushaltsführung“. Hier geht es um Einkaufen, Kochen, Waschen und Reinigen und darum, wer welche Aufgaben übernimmt. Angehörige sind oft ein wesentlicher Teil der Versorgung. Halten Sie fest, was sie leisten und was passiert, wenn sie ausfallen."]
      },
      {
        heading: "Drei-Satz-Regel für die Tour",
        paragraphs: ["Für eine kurze Notiz direkt nach dem Einsatz reichen oft drei Sätze."],
        steps: ["Was war heute anders als sonst?", "Was habe ich deshalb getan oder besprochen?", "Was muss die nächste Person wissen?"],
        example: {
          source: "Bei Herrn W. lagen die Tabletten von gestern noch in der Box. Er sagt er hat sie vergessen. Hab die Tochter angerufen, sie ist nicht rangegangen.",
          draft: [
            ["Beobachtung", "Tabletten des Vortags befanden sich noch in der Medikamentenbox."],
            ["Angabe des Kunden", "Er habe die Einnahme vergessen."],
            ["Maßnahme", "Anruf bei der Tochter, nicht erreicht."],
            ["Weiteres Vorgehen", "Nicht dokumentiert."]
          ],
          open: "Um welche Medikamente geht es, und wurde die ärztliche Praxis informiert?"
        }
      },
      {
        heading: "Angaben von Angehörigen richtig festhalten",
        paragraphs: ["Vieles erfahren Sie nur aus zweiter Hand. Im Eintrag sollte erkennbar sein, wer etwas gesagt hat und was Sie selbst gesehen haben."],
        table: {
          head: ["Unklar", "Nachvollziehbar"],
          rows: [
            ["Kunde ist nachts unruhig.", "Laut Ehefrau stand Herr P. in der letzten Nacht dreimal auf."],
            ["Isst zu wenig.", "Tochter berichtet, die Mutter lasse seit drei Tagen das Abendessen stehen. Im Kühlschrank standen zwei volle Portionen."],
            ["Hat sich gestoßen.", "Blauer Fleck am linken Unterarm sichtbar. Frau N. weiß nach eigener Angabe nicht, woher er kommt."]
          ]
        }
      },
      {
        heading: "Wenn mehrere Personen dieselbe Tour fahren",
        paragraphs: ["Vereinbaren Sie einen festen Ort für Hinweise an die nächste Person und eine Regel, wann zusätzlich angerufen wird. Dringendes gehört nicht nur in einen Bericht, den vielleicht erst morgen jemand liest."]
      },
      {
        heading: "Vertraulichkeit unterwegs",
        list: [
          "Sprechen Sie Notizen nicht im Treppenhaus oder bei offenem Autofenster ein.",
          "Nutzen Sie nur freigegebene Geräte und Anwendungen, keine privaten Messenger.",
          "Sperren Sie Geräte und lassen Sie keine Unterlagen sichtbar im Auto liegen.",
          "Diktieren Sie niemals während der Fahrt mit dem Gerät in der Hand."
        ]
      }
    ],
    faq: [
      ["Muss die Dokumentation in der Wohnung liegen?", "Das hängt von Ihrem Dokumentationssystem und den vertraglichen Regelungen ab. Wichtig ist, dass alle Beteiligten rechtzeitig an die Informationen kommen, die sie für die Versorgung brauchen."],
      ["Wer dokumentiert Angaben von Angehörigen?", "Die Pflegekraft, die die Information erhält. Kennzeichnen Sie im Eintrag, von wem die Angabe stammt."],
      ["Eignet sich KI für kurze Tourennotizen?", "Ja, gerade bei eingesprochenen Stichpunkten. Prüfen Sie den Entwurf, bevor Sie ihn übernehmen, und nicht erst am Ende der Woche."]
    ],
    product: { label: "Quinn für ambulante Pflegedienste", text: "Aus Tourennotizen und Gesprächen werden prüfbare Entwürfe. Ihr Pflegesystem bleibt führend.", href: "/loesungen/ambulante-pflege" as Route },
    demoHref: careDemo,
    related: ["beratungseinsatz-37-3-dokumentieren", "pflegedokumentation-per-sprache", "sis-schreiben"],
    sources: [einstep],
    ...date
  },
  {
    slug: "mehrsprachige-pflegedokumentation",
    topic: "Pflege",
    metaTitle: "Mehrsprachige Pflegedokumentation: Hilfe für Teams",
    description: "Mehrsprachige Pflegedokumentation: Wie Pflegekräfte Beobachtungen in ihrer Sprache festhalten, daraus deutsche Entwürfe werden und was geprüft werden muss.",
    title: "Mehrsprachige Pflegedokumentation: in der eigenen Sprache denken, auf Deutsch dokumentieren",
    answer: "Viele Pflegekräfte beobachten sehr genau, formulieren aber schriftlich nicht gern auf Deutsch. KI kann Angaben aus einer anderen Sprache in einen deutschen Entwurf übertragen. Vor der Übernahme muss eine Person prüfen, die sowohl den Inhalt als auch den deutschen Text beurteilen kann.",
    sections: [
      {
        heading: "Warum Sprache die Dokumentation beeinflusst",
        paragraphs: ["Wer unsicher schreibt, schreibt oft kürzer. Dann steht im Bericht „Alles in Ordnung“, obwohl die Kollegin mündlich viel mehr erzählt hätte. Verloren geht also keine Fachlichkeit, sondern Information."]
      },
      {
        heading: "Drei Situationen, in denen Übersetzung hilft",
        list: [
          "Eine Pflegekraft spricht ihre Beobachtung in der Erstsprache ein und erhält einen deutschen Entwurf.",
          "Ein Gespräch mit einer Bewohnerin findet in deren Muttersprache statt.",
          "Angehörige geben Informationen in einer anderen Sprache weiter."
        ]
      },
      {
        heading: "Worauf Sie bei Übersetzungen achten müssen",
        table: {
          head: ["Risiko", "So prüfen Sie"],
          rows: [
            ["Redewendungen werden wörtlich übersetzt", "Nachfragen, was gemeint ist, und das Gemeinte dokumentieren"],
            ["Körperstellen sind ungenau", "Stelle zeigen lassen und eindeutig benennen"],
            ["Schmerz oder Angst werden abgeschwächt oder verstärkt", "Originalaussage danebenlegen und vergleichen"],
            ["Verneinungen kippen", "Jede Verneinung einzeln gegenlesen"]
          ]
        }
      },
      {
        heading: "Beispiel: Türkisch zu Deutsch",
        paragraphs: ["Erfundene Aussage einer Pflegekraft. Der deutsche Entwurf ergänzt nichts."],
        example: {
          source: "„Ayşe Hanım bu gece iki kez kalktı. ‘Uyuyamıyorum’ dedi. Yanında biraz oturdum.“ (Frau A. ist heute Nacht zweimal aufgestanden. Sie sagte: „Ich kann nicht schlafen.“ Ich habe eine Weile bei ihr gesessen.)",
          draft: [
            ["Beobachtung", "Frau A. ist in der Nacht zweimal aufgestanden."],
            ["Angabe der Bewohnerin", "Sie gibt an, nicht schlafen zu können."],
            ["Maßnahme", "Pflegekraft hat eine Weile bei ihr gesessen."],
            ["Reaktion", "Nicht dokumentiert."]
          ],
          open: "Konnte Frau A. danach schlafen, und gab es einen erkennbaren Grund?"
        }
      },
      {
        heading: "Einfaches Deutsch hilft allen",
        paragraphs: ["Gute Pflegeberichte brauchen keine komplizierten Sätze. Kurze Hauptsätze sind leichter zu schreiben, zu übersetzen und unter Zeitdruck zu lesen."],
        table: {
          head: ["Kompliziert", "Einfach und genau"],
          rows: [
            ["Bei der Nahrungsaufnahme zeigte sich eine ablehnende Haltung.", "Frau T. hat das Mittagessen abgelehnt."],
            ["Es erfolgte eine Mobilisation in den Rollstuhl.", "Frau T. saß von 10 bis 11 Uhr im Rollstuhl."],
            ["Patient äußert sich dahingehend, Schmerzen zu verspüren.", "Herr G. sagt, er habe Schmerzen im Rücken."]
          ]
        }
      },
      {
        heading: "Schritt für Schritt zum geprüften Eintrag",
        steps: [
          "Beobachtung in der eigenen Sprache einsprechen oder notieren.",
          "Deutschen Entwurf öffnen und Satz für Satz mit der eigenen Aussage vergleichen.",
          "Unklare Wörter mit einer Kollegin oder einem Kollegen klären.",
          "Fehlende Angaben ergänzen, Falsches streichen.",
          "Den Entwurf fachlich prüfen lassen, wenn Sie den deutschen Text nicht sicher beurteilen können."
        ]
      },
      {
        heading: "Klare Regeln für das Team",
        steps: [
          "Festlegen, in welchen Sprachen Notizen erlaubt sind.",
          "Festlegen, wer den deutschen Text fachlich prüft.",
          "Originalaussage bis zur Prüfung verfügbar halten.",
          "Bei Einwilligungen, Aufklärung oder Konflikten eine qualifizierte Sprachmittlung hinzuziehen.",
          "Deutschförderung weiter anbieten. Technik ist eine Unterstützung und kein Ersatz dafür."
        ]
      }
    ],
    faq: [
      ["Darf Pflegedokumentation in einer anderen Sprache geführt werden?", "Die Dokumentation muss für alle Beteiligten verständlich sein, in Deutschland ist das in der Praxis Deutsch. Notizen in einer anderen Sprache können eine Vorstufe sein."],
      ["Wie zuverlässig sind KI-Übersetzungen?", "Das ist je nach Sprache, Fachgebiet und Aufnahme verschieden. Behandeln Sie jede Übersetzung als ungeprüften Entwurf."],
      ["Kann KI eine Dolmetscherin ersetzen?", "Nein. Bei Aufklärung, Einwilligung und schwierigen Gesprächen brauchen Sie qualifizierte Sprachmittlung."]
    ],
    product: { label: "Mehrsprachige Entwürfe mit Quinn", text: "Quinn bereitet aus gesprochenen Angaben in verschiedenen Sprachen einen deutschen Entwurf zur fachlichen Prüfung vor.", href: "/produkt/uebersicht" as Route },
    demoHref: careDemo,
    related: ["pflegedokumentation-per-sprache", "pflegebericht-schreiben", "ki-entwuerfe-pruefen"],
    sources: [einstep],
    ...date
  },
  {
    slug: "ki-entwuerfe-pruefen",
    topic: "Einführung & Recht",
    metaTitle: "KI-Texte in der Pflege prüfen: Checkliste für PDL & QM",
    description: "KI-Entwürfe in der Pflegedokumentation prüfen: typische Fehler, 7-Punkte-Checkliste, Stichproben und Kennzahlen für Pflegedienstleitung und Qualitätsmanagement.",
    title: "KI-Entwürfe in der Pflegedokumentation prüfen: Checkliste für PDL und QM",
    answer: "Prüfen Sie KI-Entwürfe immer gegen die Quelle und nicht nur auf guten Stil. Die gefährlichsten Fehler lesen sich flüssig: erfundene Reaktionen, verlorene Verneinungen oder ein Wunsch, der als Hilfebedarf erscheint. Legen Sie fest, wer prüft, was geprüft wird und wie Fehler gesammelt werden.",
    sections: [
      {
        heading: "Fünf typische Fehler in KI-Entwürfen",
        table: {
          head: ["Fehler", "Beispiel"],
          rows: [
            ["Ergänzung", "Gesagt: „Tee angeboten.“ Entwurf: „Tee getrunken.“"],
            ["Verlorene Verneinung", "„Keine Schmerzen“ wird zu „Schmerzen“."],
            ["Aussage wird Tatsache", "„Sie sagt, sie sei gestürzt“ wird zu „Sie ist gestürzt“."],
            ["Wunsch wird Bedarf", "„Möchte Begleitung“ wird zu „Benötigt Begleitung“."],
            ["Verallgemeinerung", "„Heute müde“ wird zu „Bewohnerin ist antriebslos“."]
          ]
        }
      },
      {
        heading: "Checkliste in sieben Punkten",
        steps: [
          "Stimmt die Person, und stimmen Datum und Uhrzeit?",
          "Steht jede Aussage des Entwurfs auch in der Quelle?",
          "Sind Verneinungen, Zahlen, Seiten und Namen richtig?",
          "Ist erkennbar, wer etwas gesagt oder beobachtet hat?",
          "Sind Maßnahmen nur dann aufgeführt, wenn sie stattgefunden haben?",
          "Sind offene Punkte geklärt oder ausdrücklich offen gelassen?",
          "Würde ich diesen Eintrag mit meinem Handzeichen vertreten?"
        ]
      },
      {
        heading: "Übung: Finden Sie den Fehler",
        paragraphs: ["Dieses erfundene Beispiel eignet sich für eine kurze Teamschulung. Der Entwurf klingt gut und enthält trotzdem einen Fehler."],
        example: {
          source: "Frau H. wollte nicht duschen. Ich habe ihr angeboten, dass wir es am Nachmittag noch mal versuchen.",
          draft: [
            ["Beobachtung", "Frau H. lehnte das Duschen ab."],
            ["Maßnahme", "Duschen auf den Nachmittag verschoben."],
            ["Reaktion", "Frau H. war damit einverstanden."]
          ],
          open: "Hat Frau H. dem Vorschlag zugestimmt? In der Quelle steht dazu nichts, die Reaktion wurde ergänzt."
        }
      },
      {
        heading: "Die Gefahr der Gewöhnung",
        paragraphs: ["Nach vielen guten Entwürfen liest man flüchtiger. Dieses Phänomen heißt Automatisierungsverzerrung: Menschen vertrauen einem System, weil es meistens richtig liegt. Dagegen helfen Stichproben, wechselnde Prüfende und die Regel, dass Zahlen und Verneinungen immer einzeln gelesen werden."]
      },
      {
        heading: "Stichproben und Kennzahlen für das QM",
        list: [
          "Anteil der Entwürfe, die inhaltlich korrigiert werden mussten",
          "Art der Korrektur: Stil, fehlende Angabe oder falscher Inhalt",
          "Zeit vom Beginn der Erfassung bis zur Übernahme",
          "Anteil offener Punkte, die vor der Übernahme geklärt wurden",
          "Rückmeldung aus dem Team: Was nervt, was hilft?"
        ],
        paragraphs: ["Unterscheiden Sie unbedingt zwischen stilistischen und inhaltlichen Korrekturen. Zehn geänderte Kommas sind harmlos, eine erfundene Reaktion ist es nicht."]
      },
      {
        heading: "Verantwortung klar regeln",
        paragraphs: [
          "Schreiben Sie in einer kurzen Verfahrensanweisung fest, für welche Einträge KI genutzt werden darf, wer prüft und was bei Fehlern passiert. Nach Artikel 4 der europäischen KI-Verordnung müssen Betreiber von KI-Systemen außerdem Maßnahmen ergreifen, um die KI-Kompetenz ihres Personals zu fördern. Eine Schulung mit echten Fehlerbeispielen ist dafür ein guter Anfang."
        ]
      }
    ],
    faq: [
      ["Wer haftet für Fehler in KI-Entwürfen?", "Das hängt vom Einzelfall ab. Organisatorisch sollte klar sein, dass eine benannte Person jeden Entwurf prüft und für die Übernahme verantwortlich ist. Lassen Sie Haftungsfragen rechtlich prüfen."],
      ["Müssen KI-Texte in der Akte gekennzeichnet werden?", "Klären Sie das mit Ihrem Datenschutz- und Qualitätsmanagement. Intern nachvollziehbar sollte in jedem Fall sein, welche Einträge mit KI vorbereitet wurden."],
      ["Reicht es, nur Stichproben zu prüfen?", "Für die Übernahme in die Akte nicht: Jeder Entwurf wird vor der Übernahme geprüft. Stichproben kommen im Qualitätsmanagement zusätzlich dazu."]
    ],
    product: { label: "Prüfung und Qualität mit Quinn", text: "Quinn zeigt offene Punkte, lässt Entwürfe vollständig bearbeiten und trennt Entwurf und Übernahme.", href: "/produkt/pruefung-qualitaet" as Route },
    demoHref: "/demo-buchen?intent=operator-scope&segment=care" as Route,
    related: ["ki-pilot-pflegeheim", "datenschutz-ki-pflegedokumentation", "ki-pflegedokumentation"],
    sources: [aiLiteracy, einstep],
    ...date
  },
  {
    slug: "datenschutz-ki-pflegedokumentation",
    topic: "Einführung & Recht",
    metaTitle: "Datenschutz bei KI in der Pflege: Was Sie klären müssen",
    description: "Datenschutz bei KI in der Pflegedokumentation: Gesundheitsdaten, Einwilligung, AVV, Schweigepflicht und DSFA. Mit Fragenkatalog für Anbietergespräche.",
    title: "Datenschutz bei KI in der Pflegedokumentation: die wichtigsten Fragen",
    answer: "Pflegedokumentation enthält Gesundheitsdaten und ist damit besonders geschützt. Vor dem Einsatz von KI sollten Einrichtungen Rechtsgrundlage, Auftragsverarbeitung, Schweigepflicht, Speicherorte und Löschung klären und prüfen, ob eine Datenschutz-Folgenabschätzung nötig ist. Beziehen Sie Ihre Datenschutzbeauftragte oder Ihren Datenschutzbeauftragten früh ein.",
    sections: [
      {
        heading: "Warum für Pflegedaten strengere Regeln gelten",
        paragraphs: ["Gesundheitsdaten gehören nach Artikel 9 DSGVO zu den besonderen Kategorien personenbezogener Daten. Für ihre Verarbeitung brauchen Sie neben einer allgemeinen Rechtsgrundlage auch eine Ausnahme nach Artikel 9. Welche das in Ihrem Fall ist, muss konkret geprüft werden. Eine pauschale Antwort gibt es nicht."]
      },
      {
        heading: "Fünf Punkte, die vor dem Start geklärt sein müssen",
        table: {
          head: ["Thema", "Kernfrage"],
          rows: [
            ["Auftragsverarbeitung (Art. 28 DSGVO)", "Gibt es einen Vertrag, der Zwecke, Unterauftragnehmer und Kontrollrechte regelt?"],
            ["Schweigepflicht (§ 203 StGB)", "Sind mitwirkende Dienstleister zur Geheimhaltung verpflichtet?"],
            ["Aufnahme von Gesprächen (§ 201 StGB)", "Wie werden Einwilligungen eingeholt, dokumentiert und widerrufen?"],
            ["Folgenabschätzung (Art. 35 DSGVO)", "Ist eine Datenschutz-Folgenabschätzung erforderlich?"],
            ["Löschung", "Wann werden Audio, Transkript und Entwurf gelöscht?"]
          ]
        }
      },
      {
        heading: "Wann eine Datenschutz-Folgenabschätzung nötig ist",
        paragraphs: ["Artikel 35 DSGVO nennt die umfangreiche Verarbeitung von Gesundheitsdaten ausdrücklich als Fall, in dem eine Folgenabschätzung erforderlich ist. Zusätzlich veröffentlichen die Aufsichtsbehörden Listen mit Verarbeitungen, für die sie verlangt wird. Bei KI in der Pflegedokumentation sollten Sie die Prüfung deshalb nicht überspringen, sondern das Ergebnis schriftlich festhalten."]
      },
      {
        heading: "Fragenkatalog für Gespräche mit Anbietern",
        list: [
          "Wo werden Audio, Text und Metadaten gespeichert und verarbeitet?",
          "Welche Unterauftragnehmer und KI-Modelle werden eingesetzt, und in welchen Ländern?",
          "Werden unsere Daten zum Training von Modellen verwendet?",
          "Wie lange bleiben Aufnahmen gespeichert, und können wir Fristen festlegen?",
          "Wer kann auf unsere Daten zugreifen, und wird das protokolliert?",
          "Wie werden Mandanten und Standorte voneinander getrennt?",
          "Was passiert mit den Daten nach Vertragsende?"
        ],
        paragraphs: ["Seien Sie vorsichtig bei Anbietern, die vollständige Konformität einfach zusichern. Ob ein Einsatz zulässig ist, hängt immer auch davon ab, wie Sie das Werkzeug in Ihrer Einrichtung nutzen."]
      },
      {
        heading: "Einwilligung zur Aufnahme verständlich erklären",
        paragraphs: ["Eine Einwilligung ist nur dann etwas wert, wenn die Person versteht, worum es geht. Eine einfache Erklärung könnte so klingen: „Ich würde unser Gespräch gern aufnehmen. Ein Computerprogramm schreibt daraus einen Entwurf, den ich prüfe. Sie können Nein sagen, und das ändert nichts an Ihrer Pflege.“ Ergänzen Sie, wie lange die Aufnahme gespeichert wird und wie die Einwilligung widerrufen werden kann. Lassen Sie den endgültigen Text von Ihrem Datenschutz prüfen."]
      },
      {
        heading: "Was im Alltag wichtig ist",
        list: [
          "Keine Bewohnerdaten in frei zugängliche Chatbots eingeben.",
          "Für Tests und Schulungen nur erfundene Fälle verwenden.",
          "Nur aufnehmen, was für die Dokumentation gebraucht wird.",
          "Einwilligungen verständlich erklären, bei Bedarf unter Einbeziehung der rechtlichen Betreuung.",
          "Eine Alternative anbieten, wenn jemand nicht aufgenommen werden möchte."
        ]
      }
    ],
    faq: [
      ["Darf man ChatGPT für die Pflegedokumentation nutzen?", "Geben Sie keine personenbezogenen Daten in Dienste ein, die Ihre Einrichtung nicht geprüft und freigegeben hat. Für dienstliche Zwecke brauchen Sie unter anderem passende Verträge und eine Rechtsgrundlage."],
      ["Reicht es, den Namen wegzulassen?", "Meist nicht. Auch ohne Namen kann eine Person durch Alter, Diagnose, Zimmer oder besondere Ereignisse erkennbar bleiben."],
      ["Muss der Betriebs- oder Personalrat beteiligt werden?", "Das kommt häufig in Betracht, zum Beispiel wenn ein System Verhalten oder Leistung von Beschäftigten erfassen kann. Klären Sie es früh, am besten vor dem ersten Test."]
    ],
    product: { label: "Datenschutz bei Quinn", text: "Hier lesen Sie, wie Quinn Daten verarbeitet. Rollen, Verträge und Löschfristen klären wir für jeden Einsatz konkret.", href: "/datenschutz" as Route },
    demoHref: "/demo-buchen?segment=care" as Route,
    related: ["ki-entwuerfe-pruefen", "ki-pilot-pflegeheim", "pflegedokumentation-per-sprache"],
    sources: [gdpr35, stgb203, stgb201, ["Datenschutzkonferenz: Liste der Verarbeitungen mit Pflicht zur DSFA (PDF)", "https://www.lda.bayern.de/media/dsfa_muss_liste_dsk_de.pdf"]],
    ...date
  },
  {
    slug: "ki-pilot-pflegeheim",
    topic: "Einführung & Recht",
    metaTitle: "KI im Pflegeheim einführen: Pilotprojekt in 6 Schritten",
    description: "KI im Pflegeheim einführen: Pilotprojekt in sechs Schritten planen, Team mitnehmen, passende Messwerte festlegen und am Ende fundiert entscheiden.",
    title: "KI im Pflegeheim einführen: So planen Sie ein Pilotprojekt",
    answer: "Ein guter Pilot ist klein, zeitlich begrenzt und hat vorab festgelegte Entscheidungskriterien. Wählen Sie einen Ablauf, ein freiwilliges Team und wenige Messwerte. Klären Sie Datenschutz und Zuständigkeiten vor dem ersten echten Fall und legen Sie fest, wann Sie abbrechen würden.",
    sections: [
      {
        heading: "Pilotprojekt in sechs Schritten",
        steps: [
          "Problem benennen: Welcher Dokumentationsablauf kostet am meisten Kraft?",
          "Ausgangslage messen: Wie lange dauert er heute, und wie oft wird nachgearbeitet?",
          "Rahmen klären: Datenschutz, Mitbestimmung, Verantwortliche und Ansprechpersonen.",
          "Mit erfundenen Fällen üben, bis das Team sicher ist.",
          "Begrenzt starten: ein Wohnbereich, ein Dokumentationsanlass, wenige Wochen.",
          "Auswerten und entscheiden: ausweiten, anpassen oder beenden."
        ]
      },
      {
        heading: "Diese Messwerte helfen bei der Entscheidung",
        table: {
          head: ["Messwert", "Was er zeigt"],
          rows: [
            ["Minuten pro Fall einschließlich Prüfung", "ob tatsächlich Entlastung entsteht"],
            ["Inhaltliche Korrekturen", "wie verlässlich die Entwürfe sind"],
            ["Offene Angaben bei der Übernahme", "ob die Dokumentation vollständiger wird"],
            ["Nachfragen von PDL oder QM", "ob sich Arbeit nur verlagert"],
            ["Zustimmung im Team", "ob das Werkzeug nach dem Pilot genutzt würde"]
          ]
        },
        paragraphs: ["Messen Sie die Ausgangslage unbedingt vor dem Start. Ohne Vergleichswert bleibt am Ende nur ein Gefühl."]
      },
      {
        heading: "Das Team mitnehmen",
        list: [
          "Erklären Sie, was sich ändert und was nicht.",
          "Sprechen Sie die Sorge vor Überwachung offen an.",
          "Beziehen Sie skeptische Kolleginnen und Kollegen ein, sie finden die wichtigen Schwachstellen.",
          "Planen Sie Übungszeit im Dienst ein.",
          "Sammeln Sie jede Woche kurz Rückmeldungen und zeigen Sie, was daraus folgt."
        ]
      },
      {
        heading: "So könnte ein Zeitplan aussehen",
        table: {
          head: ["Phase", "Was passiert"],
          rows: [
            ["Vorbereitung", "Ablauf auswählen, Ausgangslage messen, Datenschutz und Zuständigkeiten klären"],
            ["Übungswoche", "Team arbeitet mit erfundenen Fällen und sammelt erste Fehler"],
            ["Begrenzter Einsatz", "echte Fälle im vereinbarten Umfang, jeder Entwurf wird geprüft"],
            ["Zwischenstand", "Messwerte und Rückmeldungen ansehen, Ablauf nachbessern"],
            ["Auswertung", "mit der Ausgangslage vergleichen und Entscheidung dokumentieren"]
          ]
        },
        paragraphs: ["Planen Sie Puffer für Urlaub, Krankheit und Belegungsspitzen ein. Ein Pilot in einer Ausnahmesituation sagt wenig über den normalen Alltag aus."]
      },
      {
        heading: "Wann Sie abbrechen sollten",
        paragraphs: ["Legen Sie Abbruchkriterien vorher fest. Dazu gehören wiederholte inhaltliche Fehler, die erst nach der Übernahme auffallen, ungeklärte Datenschutzfragen oder ein Prüfaufwand, der die gewonnene Zeit wieder aufbraucht. Ein beendeter Pilot ist kein Scheitern, sondern eine Entscheidung auf guter Grundlage."]
      },
      {
        heading: "Welcher Ablauf eignet sich für den Anfang?",
        paragraphs: ["Gut geeignet ist ein Ablauf, der oft vorkommt, einen klaren Anfang und ein klares Ende hat und bei dem ein Fehler vor der Übernahme auffällt. Das Aufnahmegespräch oder ein einzelner Berichtsanlass erfüllen das meist. Weniger geeignet sind seltene Notfälle oder Einträge, die ohnehin nur aus wenigen Klicks bestehen."]
      },
      {
        heading: "Fragen für die Geschäftsführung und den Träger",
        list: [
          "Welche Entscheidung wollen wir nach dem Pilot treffen können?",
          "Wer trägt die fachliche, wer die technische Verantwortung?",
          "Was kostet der Betrieb einschließlich Schulung und Prüfung?",
          "Lassen sich die Ergebnisse auf andere Standorte übertragen?"
        ]
      }
    ],
    faq: [
      ["Wie lange sollte ein KI-Pilot in der Pflege dauern?", "So lange, dass genügend typische Fälle zusammenkommen und die erste Eingewöhnung vorbei ist. Bei einem häufigen Ablauf sind vier bis sechs Wochen ein sinnvoller Rahmen."],
      ["Müssen wir für einen Pilot die Pflegesoftware wechseln?", "Nein. Eine Entwurfshilfe lässt sich testen, ohne das führende System zu verändern."],
      ["Kann man mit echten Bewohnerdaten testen?", "Erst wenn Datenschutz, Verträge und Einwilligungen geklärt sind. Für den Einstieg eignen sich erfundene Fälle besser."]
    ],
    product: { label: "Das Quinn-Pilotprogramm", text: "Ein abgegrenzter Ablauf, vereinbarte Messwerte und eine gemeinsame Auswertung als Grundlage für Ihre Entscheidung.", href: "/pilotprogramm" as Route },
    demoHref: "/demo-buchen?intent=pilot-pricing&segment=care" as Route,
    related: ["ki-entwuerfe-pruefen", "datenschutz-ki-pflegedokumentation", "ki-pflegedokumentation"],
    sources: [sgb113, aiLiteracy],
    ...date
  },
  {
    slug: "ki-dokumentation-arztpraxis",
    topic: "Medizin",
    metaTitle: "KI-Dokumentation in der Arztpraxis: Ablauf und Grenzen",
    description: "KI-Dokumentation in der Arztpraxis: vom Patientengespräch zum geprüften Eintrag. Anforderungen nach § 630f BGB, Einwilligung, Fehlerquellen und Checkliste.",
    title: "KI-Dokumentation in der Arztpraxis: vom Gespräch zum geprüften Eintrag",
    answer: "KI kann aus dem Patientengespräch oder einem Diktat einen strukturierten Entwurf für Anamnese, Verlauf oder Befundzusammenfassung erstellen. Diagnose, Therapieentscheidung und Freigabe bleiben ärztliche Aufgaben. Der Entwurf wird vor der Übernahme in die Praxissoftware geprüft.",
    sections: [
      {
        heading: "Was dokumentiert werden muss",
        paragraphs: ["§ 630f BGB verpflichtet Behandelnde, die Behandlungsakte in unmittelbarem zeitlichen Zusammenhang mit der Behandlung zu führen. Aufzuzeichnen sind die aus fachlicher Sicht wesentlichen Maßnahmen und Ergebnisse, insbesondere:"],
        list: ["Anamnese und Diagnosen", "Untersuchungen, Ergebnisse und Befunde", "Therapien, Eingriffe und ihre Wirkungen", "Einwilligungen und Aufklärungen"]
      },
      {
        heading: "Änderungen müssen nachvollziehbar bleiben",
        paragraphs: ["Berichtigungen sind nur zulässig, wenn der ursprüngliche Inhalt und der Zeitpunkt der Änderung erkennbar bleiben. Das gilt auch für elektronische Akten. Deshalb ist es sinnvoll, Entwürfe außerhalb der Akte zu bearbeiten und erst die geprüfte Fassung zu übernehmen. Aufbewahrt wird die Akte in der Regel zehn Jahre nach Abschluss der Behandlung."]
      },
      {
        heading: "Ein Ablauf, der im Sprechzimmer funktioniert",
        steps: [
          "Patientin oder Patient informieren und Einwilligung zur Aufnahme klären.",
          "Gespräch wie gewohnt führen, Befunde laut aussprechen.",
          "Entwurf nach der Behandlung öffnen und mit der Erinnerung abgleichen.",
          "Offene Punkte klären, Diagnose und Procedere selbst ergänzen.",
          "Ärztlich freigeben und in die Praxissoftware übernehmen."
        ]
      },
      {
        heading: "Beispiel: Nicht erfragt heißt nicht ausgeschlossen",
        paragraphs: ["Der Fall ist erfunden. Ein guter Entwurf unterscheidet zwischen „verneint“ und „nicht erhoben“."],
        example: {
          source: "Seit etwa einer Woche habe ich Druck im Oberbauch, meist nach dem Essen. Erbrochen habe ich nicht. Ich nehme ab und zu Ibuprofen wegen dem Rücken.",
          draft: [
            ["Aktuelle Beschwerden", "Druckgefühl im Oberbauch seit etwa einer Woche, überwiegend nach dem Essen."],
            ["Verneint", "Erbrechen."],
            ["Medikation", "Gelegentlich Ibuprofen wegen Rückenbeschwerden, Dosis nicht angegeben."],
            ["Nicht erhoben", "Stuhlveränderungen, Gewichtsverlust, Allergien."]
          ],
          open: "Welche Dosis Ibuprofen wird wie oft eingenommen?"
        }
      },
      {
        heading: "Welche Dokumente sich eignen",
        table: {
          head: ["Dokument", "Worauf es bei der Prüfung ankommt"],
          rows: [
            ["Anamnese", "Verneintes und nicht Erfragtes sauber trennen"],
            ["Verlaufsnotiz", "Veränderung gegenüber dem letzten Termin und nächste Schritte"],
            ["SOAP-Notiz", "Berichtetes und Untersuchtes nicht vermischen"],
            ["Befundzusammenfassung", "Werte, Einheiten und Herkunft des Befunds"]
          ]
        },
        paragraphs: ["Beginnen Sie mit dem Dokument, das in Ihrer Praxis am häufigsten vorkommt. Aufklärungsgespräche und Einwilligungen eignen sich für den Einstieg weniger, weil dort besondere Anforderungen gelten."]
      },
      {
        heading: "Diktat oder Gesprächsaufnahme?",
        paragraphs: ["Beim Diktat nach dem Termin sprechen nur Sie. Das ist organisatorisch einfacher, kostet aber zusätzliche Zeit und lebt von der Erinnerung. Bei der Aufnahme des Gesprächs geht weniger verloren, dafür brauchen Sie einen verlässlichen Ablauf für Information, Einwilligung und Löschung. Viele Fragen lassen sich klären, wenn Sie mit dem Diktat anfangen."]
      },
      {
        heading: "Worauf Praxen besonders achten sollten",
        list: [
          "Dosierungen, Einheiten und Medikamentennamen immer einzeln prüfen.",
          "Keine Diagnose übernehmen, die im Gespräch nicht gestellt wurde.",
          "Angaben von Begleitpersonen als solche kennzeichnen.",
          "Festlegen, wie Aufnahme und Transkript nach der Freigabe behandelt werden.",
          "Eine Behandlung ohne Aufnahme muss jederzeit möglich sein."
        ]
      }
    ],
    faq: [
      ["Darf KI Arztgespräche mitschreiben?", "Dafür muss vorab geklärt sein, auf welcher Rechtsgrundlage die Daten verarbeitet werden und dass alle Beteiligten mit der Aufnahme einverstanden sind. Unbefugte Aufnahmen können nach § 201 StGB strafbar sein."],
      ["Wer trägt die Verantwortung für den Eintrag?", "Die Dokumentationspflicht liegt bei den Behandelnden. Ein KI-Entwurf ändert daran nichts."],
      ["Überträgt Quinn Texte automatisch in die Praxissoftware?", "Nein. Der freigegebene Text wird manuell übernommen. Eine automatische Schnittstelle bietet Quinn hier nicht an."]
    ],
    product: { label: "Quinn für Medizin", text: "Anamnese, Verlauf, SOAP-Notiz und Befundzusammenfassung als prüfbare Entwürfe mit ärztlicher Freigabe.", href: "/loesungen/medizin" as Route },
    demoHref: medicineDemo,
    related: ["soap-schema", "datenschutz-ki-pflegedokumentation", "ki-entwuerfe-pruefen"],
    sources: [bgb630f, stgb201, stgb203],
    ...date
  },
  {
    slug: "soap-schema",
    topic: "Medizin",
    metaTitle: "SOAP-Schema: Aufbau, Beispiel und Vorlage",
    description: "SOAP-Schema verständlich erklärt: Subjektiv, Objektiv, Assessment, Plan. Mit Beispiel, Vorlage zum Kopieren und Tipps für KI-gestützte SOAP-Notizen.",
    title: "SOAP-Schema: Aufbau, Beispiel und Vorlage für die Dokumentation",
    answer: "SOAP steht für Subjektiv, Objektiv, Assessment und Plan. Das Schema trennt, was die Patientin oder der Patient berichtet, was untersucht wurde, wie die Situation eingeschätzt wird und was als Nächstes geschieht. So bleibt der Gedankengang der Behandlung für andere nachvollziehbar.",
    sections: [
      {
        heading: "Die vier Abschnitte im Überblick",
        table: {
          head: ["Abschnitt", "Inhalt"],
          rows: [
            ["S – Subjektiv", "Beschwerden, Verlauf und Anliegen in den Worten der Patientin oder des Patienten"],
            ["O – Objektiv", "Untersuchungsbefunde, Messwerte und Beobachtungen"],
            ["A – Assessment", "ärztliche Einschätzung, Diagnose oder Verdachtsdiagnose"],
            ["P – Plan", "Therapie, Diagnostik, Aufklärung und Kontrolle"]
          ]
        }
      },
      {
        heading: "SOAP-Beispiel",
        paragraphs: ["Erfundenes Beispiel für eine kurze Notiz nach einem Gespräch wegen Halsschmerzen."],
        table: {
          head: ["Abschnitt", "Notiz"],
          rows: [
            ["S", "Halsschmerzen seit zwei Tagen, Schlucken unangenehm. Husten wird verneint. Allergien: keine bekannt."],
            ["O", "Temperatur 37,9 °C. Rachen gerötet, keine Beläge sichtbar. Lunge auskultatorisch frei."],
            ["A", "Verdacht auf viralen Infekt der oberen Atemwege."],
            ["P", "Symptomatische Behandlung besprochen. Wiedervorstellung bei Verschlechterung oder ausbleibender Besserung nach drei Tagen."]
          ]
        }
      },
      {
        heading: "Vorlage zum Übernehmen",
        list: [
          "S: Anlass, Beginn, Verlauf, Begleitsymptome, was wird verneint, bisherige Behandlung",
          "O: Allgemeinzustand, relevante Befunde, Messwerte mit Einheit",
          "A: Einschätzung, Differenzialdiagnosen, Begründung",
          "P: Maßnahmen, Verordnungen, Aufklärung, Kontrolle, Zuständigkeit"
        ]
      },
      {
        heading: "Subjektiv oder objektiv? Fünf Grenzfälle",
        table: {
          head: ["Angabe", "Gehört zu"],
          rows: [
            ["„Ich hatte gestern 39 Grad Fieber.“", "Subjektiv, weil es berichtet und nicht in der Praxis gemessen wurde"],
            ["Temperatur in der Praxis 38,2 °C", "Objektiv"],
            ["Patientin humpelt beim Hereinkommen", "Objektiv, weil es beobachtet wurde"],
            ["Ehemann berichtet von Atempausen im Schlaf", "Subjektiv, mit Hinweis auf die Quelle"],
            ["Laborwert aus einem mitgebrachten Befund", "Objektiv, mit Datum und Herkunft"]
          ]
        }
      },
      {
        heading: "Wann sich SOAP lohnt",
        paragraphs: ["Das Schema ist besonders hilfreich, wenn mehrere Personen dieselbe Patientin oder denselben Patienten betreuen oder ein Problem über mehrere Termine verfolgt wird. Bei einem reinen Rezeptwunsch genügt oft eine kurze Notiz. Wichtiger als das vollständige Ausfüllen aller vier Abschnitte ist, dass die Begründung für das weitere Vorgehen erkennbar bleibt."]
      },
      {
        heading: "Häufige Fehler",
        list: [
          "Angaben der Patientin stehen unter „Objektiv“.",
          "Der Plan enthält Maßnahmen, die das Assessment nicht begründet.",
          "„Unauffällig“ steht da, obwohl nicht untersucht wurde.",
          "Es fehlt, wann und warum eine Kontrolle nötig ist."
        ]
      },
      {
        heading: "SOAP-Notizen mit KI vorbereiten",
        paragraphs: [
          "Bei „Subjektiv“ und „Objektiv“ kann KI gut unterstützen, sofern Befunde im Gespräch ausgesprochen wurden. Beim Assessment ist Zurückhaltung nötig: Es gehört nur in den Entwurf, was die Ärztin oder der Arzt selbst formuliert hat. Eine von der KI ergänzte Verdachtsdiagnose wäre keine Dokumentation, sondern eine Behauptung."
        ]
      },
      {
        heading: "Passt SOAP auch für die Pflege?",
        paragraphs: ["In der Langzeitpflege in Deutschland ist das Strukturmodell mit SIS, Maßnahmenplan, Berichteblatt und Evaluation weit verbreitet. Für Pflegeberichte eignet sich eine Gliederung nach Anlass, Beobachtung, Maßnahme und Reaktion meist besser als ein ärztlich geprägtes Schema."]
      }
    ],
    faq: [
      ["Was bedeutet SOAP in der Medizin?", "SOAP ist die Abkürzung für Subjektiv, Objektiv, Assessment und Plan und beschreibt die vier Abschnitte einer Verlaufsnotiz."],
      ["Ist das SOAP-Schema Pflicht?", "Nein. § 630f BGB regelt, was in die Behandlungsakte gehört, schreibt aber kein bestimmtes Schema vor."],
      ["Was gehört nicht in „Objektiv“?", "Alles, was nur berichtet und nicht untersucht, gemessen oder beobachtet wurde. Das steht unter „Subjektiv“."]
    ],
    product: { label: "SOAP-Notizen mit Quinn vorbereiten", text: "Quinn ordnet Gesprächsangaben in SOAP-Abschnitte und zeigt offene Punkte. Freigegeben wird ärztlich.", href: "/loesungen/medizin" as Route },
    demoHref: medicineDemo,
    related: ["ki-dokumentation-arztpraxis", "ki-entwuerfe-pruefen", "pflegebericht-schreiben"],
    sources: [bgb630f],
    ...date
  }
];

export const guidePath = "/ratgeber";

export function getGuideArticle(slug: string) {
  return guideArticles.find((article) => article.slug === slug);
}

export function guideHref(slug: string) {
  return `${guidePath}/${slug}` as Route;
}

/** German-only content: canonical and "de", no invented English counterpart. */
export function guideAlternates(path: string) {
  const url = `${siteUrl}${path}`;
  return { canonical: url, languages: { de: url, "x-default": url } };
}
