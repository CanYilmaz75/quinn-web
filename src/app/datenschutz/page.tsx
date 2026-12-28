import type { Metadata } from "next";

import { buildSeoAlternates } from "@/content/public-site";
import { Database, FileText, LockKeyhole, UserCheck } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { legalDetails } from "@/lib/legal-details";

export const metadata: Metadata = {
  alternates: buildSeoAlternates("/datenschutz"),
  title: "Datenschutz | Quinn",
  description: "Datenschutzhinweise zu Quinn, verarbeiteten Daten, Rechtsgrundlagen und Betroffenenrechten."
};

const quickFacts = [
  {
    label: "Verantwortlicher",
    value: `${legalDetails.providerName}, ${legalDetails.address}. Kontakt: ${legalDetails.email}`,
    icon: UserCheck
  },
  {
    label: "Datenschutzkontakt",
    value: legalDetails.privacyContact,
    icon: LockKeyhole
  },
  {
    label: "Betrieb und Datenbank",
    value: "Vercel und Supabase, Region Frankfurt",
    icon: Database
  },
  {
    label: "KI-Verarbeitung",
    value: "OpenAI für Transkription und Entwürfe, derzeit nicht auf die EU beschränkt",
    icon: FileText
  }
];

const privacySections = [
  {
    title: `1. Verantwortlicher`,
    body: `Verantwortlich für diese Website, für Nutzerkonten und für die Kundenverwaltung ist ${legalDetails.providerName}, ${legalDetails.address}. Kontakt: ${legalDetails.email}, ${legalDetails.phoneDisplay}. Datenschutzfragen beantwortet Can Yilmaz unter ${legalDetails.privacyContact}. Ein Datenschutzbeauftragter ist derzeit nicht benannt.`
  },
  {
    title: `2. Inhalte aus Pflege und Medizin`,
    body: `Für Aufnahmen, Transkripte, Berichte und SIS ist die Einrichtung oder Praxis verantwortlich, die Quinn einsetzt. Quinn verarbeitet diese Inhalte in ihrem Auftrag nach Art. 28 DSGVO. Betroffene Personen wenden sich deshalb zuerst an ihre Einrichtung oder Praxis. Die Hinweise zur Anwendung beschreiben, was dabei technisch geschieht.`
  },
  {
    title: `3. Besuch der Website`,
    body: `Beim Aufruf verarbeitet unser Hosting-Anbieter Vercel technisch notwendige Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browserangaben, um die Website auszuliefern und zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Vercel Web Analytics wird nur mit Einwilligung geladen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Die Einwilligung kann jederzeit für die Zukunft widerrufen werden.`
  },
  {
    title: `4. Demo-Anfrage`,
    body: `Bei einer Anfrage verarbeiten wir Name, E-Mail-Adresse, Organisation und Anliegen sowie freiwillige Angaben wie Telefonnummer, Teamgröße und Land. Rechtsgrundlage sind vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) oder unser berechtigtes Interesse, Anfragen zu beantworten (lit. f). Die Anfrage wird bei Supabase gespeichert und uns per E-Mail über Google zugestellt. Bitte senden Sie über das Formular keine Gesundheitsdaten.`
  },
  {
    title: `5. Newsletter`,
    body: `Für den Newsletter verarbeiten wir Ihre E-Mail-Adresse und die Stelle der Anmeldung auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können die Einwilligung jederzeit per E-Mail an uns widerrufen. Danach verwenden wir die Adresse nicht mehr für den Newsletter.`
  },
  {
    title: `6. Nutzerkonto`,
    body: `Für Konten verarbeiten wir Name, E-Mail-Adresse, Rolle, Organisation, Anmeldedaten und Protokolle wichtiger Aktionen. Das ist nötig, um den Dienst bereitzustellen, Zugriffe zu schützen und Änderungen nachzuvollziehen (Art. 6 Abs. 1 lit. b und f DSGVO). Konten werden nur auf Einladung angelegt.`
  },
  {
    title: `7. Aufnahme und KI-Verarbeitung`,
    body: `Nutzer können Gespräche aufnehmen, Audiodateien hochladen oder Text eingeben. OpenAI wandelt Audio in Text um und erstellt Entwürfe für Berichte, SIS und medizinische Dokumente. Im SIS-Gespräch kann Ton bereits während des Gesprächs an OpenAI übertragen werden, um offene Themen zu erkennen und Fragen vorzuschlagen. Alle Ergebnisse sind Entwürfe und werden von Fachpersonen geprüft. Quinn trifft keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO und stellt keine Diagnosen.`
  },
  {
    title: `8. Gesundheitsdaten und Einverständnis`,
    body: `Die Inhalte können Gesundheitsdaten nach Art. 9 DSGVO enthalten. Die Einrichtung oder Praxis legt die Rechtsgrundlage fest und informiert die betroffenen Personen. Vor einer Aufnahme muss in Quinn das Einverständnis der Beteiligten bestätigt werden. Es ist freiwillig und kann gegenüber der Einrichtung oder Praxis für die Zukunft widerrufen werden. Sie kann Aufnahmen und Transkripte dann in Quinn löschen; geprüfte Dokumentation kann aus rechtlichen Gründen erhalten bleiben.`
  },
  {
    title: `9. Empfänger`,
    body: `Wir setzen folgende Dienstleister ein: Vercel für den Betrieb von Website und Anwendung, Supabase für Anmeldung, Datenbank und Dateispeicher, OpenAI für Transkription und KI-Entwürfe sowie Google für die Zustellung von Demo-Anfragen per E-Mail. Die Anwendung läuft bei Vercel in der Region Frankfurt, die Datenbank bei Supabase ebenfalls in Frankfurt.`
  },
  {
    title: `10. Verarbeitung außerhalb der EU`,
    body: `Die KI-Verarbeitung durch OpenAI ist derzeit nicht auf die EU beschränkt. Inhalte können insbesondere in den USA verarbeitet werden. Auch bei Vercel, Supabase und Google sind Zugriffe aus Drittländern möglich. Grundlage der Übermittlung sind je nach Anbieter EU-Standardvertragsklauseln oder ein Angemessenheitsbeschluss (Art. 45 und 46 DSGVO). Informationen zu den Garantien erhalten Sie auf Anfrage. OpenAI verwendet Inhalte aus der Programmierschnittstelle nach eigenen Angaben standardmäßig nicht zum Training und kann sie zur Missbrauchserkennung in der Regel bis zu 30 Tage speichern.`
  },
  {
    title: `11. Speicherdauer`,
    body: `Aufnahmen aus Pflegeberatung und SIS werden spätestens sechs Monate nach der Speicherung gelöscht. In der Medizin gelten als Standard 7 Tage für Aufnahmen, 30 Tage für Transkripte und Exporte und 365 Tage für nicht freigegebene Entwürfe. Freigegebene medizinische Dokumente und die zugehörigen Transkripte sowie Berichte, Transkripte und SIS der Pflege bleiben gespeichert, bis die Einrichtung oder Praxis ihre Löschung anweist oder der Vertrag endet, soweit keine gesetzliche Pflicht entgegensteht. Technische Nachweise zur KI-Nutzung werden nach 400 Tagen gelöscht. Demo-Anfragen löschen wir, wenn sie erledigt sind und keine Geschäftsbeziehung oder gesetzliche Pflicht besteht.`
  },
  {
    title: `12. Speicherung auf dem Gerät`,
    body: `Für die Anmeldung verwendet Quinn notwendige Cookies. Während einer Aufnahme speichert die Anwendung eine unverschlüsselte Sicherungskopie im Browser, damit das Gespräch bei einem Absturz nicht verloren geht. Sie wird gelöscht, sobald die Aufnahme gespeichert oder verworfen ist, und nach Bestätigung beim Abmelden. Bleibt sie zurück, wird sie beim nächsten Öffnen der Anwendung nach 24 Stunden gelöscht. Beides ist für den gewünschten Dienst erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).`
  },
  {
    title: `13. Ihre Rechte`,
    body: `Sie haben nach Maßgabe der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Einwilligungen können Sie jederzeit für die Zukunft widerrufen. Verarbeitungen auf Grundlage berechtigter Interessen können Sie aus Gründen Ihrer besonderen Situation widersprechen. Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit.`
  },
  {
    title: `14. Pflicht zur Angabe und Änderungen`,
    body: `Pflichtangaben in Formularen und Konten sind nötig, um die Anfrage zu beantworten oder den Dienst bereitzustellen. Wir passen diese Hinweise an, wenn sich Verarbeitung, Dienstleister oder Rechtslage ändern.`
  }
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold text-muted-foreground">{children}</p>;
}

export default function DatenschutzPage() {
  return (
    <main className="quinn-editorial-page min-h-screen bg-white text-foreground">
      <SiteHeader />

      <section className="quinn-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="max-w-xl">
            <Eyebrow>Datenschutz</Eyebrow>
            <h1 className="mt-5 quinn-h2">Datenschutzhinweise</h1>
            <p className="mt-5 text-base leading-7 text-secondary-foreground">
              Diese Hinweise beschreiben die Datenverarbeitungen der Website und der Quinn-Anwendung nach aktuellem
              Stand. Konkrete Kundenverarbeitungen, Rechtsgrundlagen, Aufbewahrungsfristen und Transferprüfungen werden
              zusätzlich im jeweiligen Vertrags- und Nutzungskontext festgelegt.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">Stand: {legalDetails.lastUpdatedDe}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {quickFacts.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="border-t border-border py-5">
                  <Icon className="h-4 w-4 text-foreground" />
                  <p className="mt-4 text-xs font-semibold text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-secondary-foreground">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="quinn-container grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <Eyebrow>Pflichtinformationen</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
              Verarbeitung nachvollziehbar erklaert.
            </h2>
          </div>
          <div className="space-y-8">
            {privacySections.map((section) => (
              <section key={section.title}>
                <h3 className="text-xl font-semibold text-foreground">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary-foreground">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
