# Quinn Web

Öffentliche Website für [quinnhealth.de](https://quinnhealth.de).

## Repository-Grenze

Dieses Repository enthält ausschließlich die öffentliche Quinn-Website:

- deutsche und englische Marketing-, Produkt- und Informationsseiten
- öffentliche Markenassets
- SEO, Sitemap, Robots und Cookie-Einstellungen
- Demo- und Newsletter-Formulare

Nicht enthalten sind Authentifizierung, geschützte Workspaces, klinische APIs, Supabase-Administration, AI-Provider, Datenbankmigrationen oder andere Produkt-Interna. Diese liegen im privaten Repository `quinn-app`.

## Lokale Entwicklung

```bash
npm ci
npm run dev
```

Optionale Umgebungsvariablen:

```bash
NEXT_PUBLIC_APP_URL=https://app.quinnhealth.de
QUINN_APP_URL=https://app.quinnhealth.de
```

In Produktion ist `MARKETING_PROXY_SECRET` gesetzt (gleicher Wert wie im App-Projekt). Damit gibt der Proxy die Besucher-IP für das Rate-Limit der App weiter; ohne gültiges Secret ignoriert die App sie.

Login und Marketing-Proxy sind bewusst auf `https://app.quinnhealth.de` festgelegt; die oben genannten historischen Variablen überschreiben diese Grenze nicht. Im Browser befinden sich keine Supabase-Service-Role- oder AI-Schlüssel.

## Staging → Produktion

Die öffentlichen DE/EN-Oberflächen aus `quinn-web-staging` werden selektiv übernommen. Produktion läuft im Vercel-Projekt `quinn-pws`, Git-Branch `quinn-web/main`, unter `https://quinnhealth.de`.

- Die vollständige öffentliche Präsentation umfasst das gemeinsame Editorial-System, alle DE/EN-Unterseiten, fokussierte Demo-Seiten und integrierte SIS-/Schichtübergabe-Anwendungsseiten. Interne Staging-Konfiguration, Datenschutz-Testbanner und synthetische Formverträge werden nicht übernommen.
- Pflege und Medizin sind gleichwertige Einstiege; Produktübersicht und Prüfung/Qualität haben eigene Sprachpaare.
- Demo-Bereich bleibt editierbar. Da die App noch kein separates Segmentfeld persistiert, wird eine gewählte Zielgruppe zusätzlich im vorhandenen `interest`-Feld gespeichert; allgemeine Anfragen bleiben ohne Vorwahl.
- Echte Demo-/Newsletter-Anfragen gehen über den bestehenden App-Proxy. Keine Staging-Receipts, Blob-Storage oder synthetische E-Mail-Beschränkung in Produktion.
- Canonicals, vollständige Sitemap, Robots, Login und consent-gated Vercel Analytics bleiben Produktionsfunktionen. Staging bleibt separat geschützt und nicht indexierbar.
- Vorherige Produktions-SHAs bleiben als Git-Rollback verfügbar. Nach Push Deployment-SHA, Live-Routen, Form-Persistenz und QA-Cleanup verifizieren.

Verfügbare Sicherheitspatches wurden aktualisiert. Die öffentliche Formularvalidierung nutzt Zod 4 mit Regressionstests für Normalisierung, Pflichtfelder, Einwilligung und serialisierbare Fehler. Vollständiger und produktionsbezogener Audit müssen ohne Abschwächung der CI-Schranke geprüft werden.

## Ratgeber

`/ratgeber` enthält deutschsprachige Fachbeiträge. Alle Texte liegen in `src/content/guide.ts`; ein neuer Eintrag erzeugt Seite, Metadaten, strukturierte Daten, Übersicht und Sitemap-Eintrag. Die Beiträge sind über Footer und Sitemap erreichbar und stehen bewusst nicht in der Hauptnavigation.

Inhalte müssen für Besucher sichtbar und eigenständig nützlich sein (keine versteckten Texte). Rechtliche und fachliche Aussagen an Primärquellen prüfen und bei Änderungen `updated` anpassen.

## Qualitätsprüfungen

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm audit --audit-level=high
```

## Herkunft

Der öffentliche Code wurde als Clean Export aus dem kombinierten Quinn-Repository auf Basis von Commit `1271efad4e4b6c1659dbc8b7218f40018b58290a` übernommen. Die frühere App-Historie ist nicht Bestandteil dieses Repositories.
