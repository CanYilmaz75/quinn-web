# Pflege-Anwendungsseiten

## Bestehende und neue URLs

- SIS: `/anwendungen/sis-aufnahme` ↔ `/en/use-cases/sis-intake` (bestehende URLs weiterentwickelt, keine Duplikate).
- Übergabe: `/anwendungen/schichtuebergabe` ↔ `/en/use-cases/care-handover` (neu).
- Gemeinsame Komposition: `src/components/marketing/care-use-case.tsx` und CSS-Modul; kein neues Laufzeit-/Bildpaket.
- Produktmenü auf Desktop/Mobil, Footer, Pflege-Hub und gegenseitige Querverweise integrieren beide Wege.
- Demo: `intent=sis` bzw. `intent=handover`, jeweils `segment=care`. Explizite Bereichswahl bleibt editierbar. Vorwahl und Sprachwechsel sind kontrollierte Metadaten, kein Freitext.

## Referenzen und Produktwahrheit

Inspiration: die vom Nutzer verlinkten voize-Seiten zu SIS und digitaler Schichtübergabe. Übernommen werden Hierarchie, greifbarer Produktbeweis und Anwendungsrhythmus, nicht Bilder, Texte, Kennzahlen, Kundenlogos oder behauptete Schnittstellen.

Read-only geprüft gegen `CanYilmaz75/quinn-app`, main `61a86498127cbc71dd908c79d74e9d2ae2e4b30f`: `src/lib/care-protocols.ts` enthält den Protokolltyp `handover` / Übergabeprotokoll. Das begründet eine Seite für die Vorbereitung aus bereitgestellten Angaben, nicht eine automatische Aggregation sämtlicher Schichtdaten. Keine privaten Produktdateien wurden in die Website kopiert. Vorhandene SIS-Erfassung/Prüfung/manuelle Übernahme bleibt die Grundlage der SIS-Seite. Codebelege ersetzen keine externe klinische, rechtliche oder Datenschutzfreigabe.

## Inhaltliche Grenzen

- Beispiele sind ausdrücklich fiktiv, ungeprüft und keine Live-Demo.
- SIS-Wünsche werden nicht als beobachteter Hilfebedarf dargestellt. Sechs Themenfelder bedeuten keine vollständige Erhebung oder MD-Konformität. Ambulante Themenstruktur wird gesondert erklärt.
- Das Übergabe-Beispiel verwendet die sechs allgemeinen Pflegeprotokoll-Abschnitte, trennt Bewohnerangabe und Beobachtung und erfindet weder Reaktion noch weiteres Vorgehen.
- Keine automatische Risikoerkennung, Maßnahmenempfehlung, Live-Stationsübersicht, vollständige Schichtaggregation oder automatische Fachsystemübertragung.
- Bestehendes Pflegesystem bleibt führend; fachliche Verantwortung bleibt beim Team.

## Prüfung

Historische Staging-Prüfung: 88 Regressionstests sowie Lint, Typecheck und Build; vier Routen bei 320/390/768/1440 CSS-Pixeln inklusive Staging-noindex und synthetischer Anfragen. Für Produktion werden diese Grenzen bewusst angepasst: indexierbare Sprachpaare und Sitemap, echte Demo-Verträge, App-Proxy und consent-gated Analytics bleiben erhalten. Die Produktions-Promotion benötigt eigene lokale und Live-Nachweise; historische Staging-Ergebnisse ersetzen diese nicht.
