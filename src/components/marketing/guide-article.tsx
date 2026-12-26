import type { Route } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TrackedDemoLink } from "@/components/analytics/tracked-demo-link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getGuideArticle, guideArticles, guideHref, guidePath, type GuideArticle, type GuideSection } from "@/content/guide";
import { buildFaqJsonLd, siteUrl } from "@/content/public-site";
import styles from "./guide-article.module.css";

const topics = ["Pflege", "Medizin", "Einführung & Recht"] as const;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));

function anchor(heading: string) {
  return heading
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function breadcrumb(article?: GuideArticle) {
  const items = [
    ["Startseite", siteUrl],
    ["Ratgeber", `${siteUrl}${guidePath}`],
    ...(article ? [[article.title, `${siteUrl}${guideHref(article.slug)}`]] : [])
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item }))
  };
}

function articleJsonLd(article: GuideArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: "de-DE",
    mainEntityOfPage: `${siteUrl}${guideHref(article.slug)}`,
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    citation: article.sources.map(([, url]) => url)
  };
}

function Section({ section }: { section: GuideSection }) {
  const id = anchor(section.heading);
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{section.heading}</h2>
      {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
      {section.list ? <ul className={styles.list}>{section.list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
      {section.steps ? <ol className={styles.steps}>{section.steps.map((item) => <li key={item}>{item}</li>)}</ol> : null}
      {section.table ? (
        <table className={styles.table}>
          <thead><tr>{section.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{section.table.rows.map(([left, right]) => <tr key={left}><td>{left}</td><td>{right}</td></tr>)}</tbody>
        </table>
      ) : null}
      {section.example ? (
        <figure className={styles.example}>
          <figcaption>Fiktives Beispiel · Gesagt</figcaption>
          <blockquote>{section.example.source}</blockquote>
          <div className={styles.draft}>
            <p className={styles.label}>Entwurf · ungeprüft</p>
            <dl>{section.example.draft.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
          </div>
          <div className={styles.open}><p className={styles.label}>Noch zu klären</p><p>{section.example.open}</p></div>
        </figure>
      ) : null}
    </section>
  );
}

export function GuideArticlePage({ article }: { article: GuideArticle }) {
  const related = article.related.map(getGuideArticle).filter((entry): entry is GuideArticle => Boolean(entry));
  const segment = article.topic === "Medizin" ? "ärztliche" : "pflegefachliche";

  return (
    <div className={`quinn-editorial-page ${styles.page}`}>
      <SiteHeader />
      <main id="main-content">
        <JsonLd data={articleJsonLd(article)} />
        <JsonLd data={breadcrumb(article)} />
        <JsonLd data={buildFaqJsonLd(article.faq.map(([question, answer]) => ({ question, answer })))} />

        <div className={styles.frame}>
          <nav aria-label="Brotkrumen" className={styles.crumbs}>
            <Link href={"/" as Route}>Startseite</Link><span aria-hidden="true">/</span>
            <Link href={guidePath as Route}>Ratgeber</Link>
          </nav>
          <header className={styles.head}>
            <p className={styles.topic}>{article.topic}</p>
            <h1>{article.title}</h1>
            <p className={styles.answer}>{article.answer}</p>
            <p className={styles.meta}>Herausgeber: Quinn · Stand: <time dateTime={article.updated}>{formatDate(article.updated)}</time></p>
          </header>

          <div className={styles.layout}>
            <article className={styles.body}>
              {article.sections.map((section) => <Section key={section.heading} section={section} />)}
              <section className={styles.faq} aria-labelledby="haeufige-fragen">
                <h2 id="haeufige-fragen">Häufige Fragen</h2>
                {article.faq.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
              </section>
              <section className={styles.sources} aria-labelledby="quellen">
                <h2 id="quellen">Quellen</h2>
                <ul className={styles.list}>
                  {article.sources.map(([label, url]) => <li key={url}><a href={url} rel="noopener">{label}</a></li>)}
                </ul>
                <p className={styles.note}>
                  Dieser Beitrag informiert allgemein und ersetzt keine {segment}, rechtliche oder datenschutzrechtliche Beratung. Fehler entdeckt? Schreiben Sie an <a href="mailto:can@quinnhealth.de">can@quinnhealth.de</a>.
                </p>
              </section>
            </article>
            <nav className={styles.toc} aria-label="Inhalt">
              <p className={styles.label}>Inhalt</p>
              <ol>
                {article.sections.map(({ heading }) => <li key={heading}><a href={`#${anchor(heading)}`}>{heading}</a></li>)}
                <li><a href="#haeufige-fragen">Häufige Fragen</a></li>
              </ol>
            </nav>
          </div>

          <aside className={styles.product} aria-labelledby="produkt">
            <div><h2 id="produkt">{article.product.label}</h2><p>{article.product.text}</p></div>
            <div className={styles.actions}>
              <TrackedDemoLink href={article.demoHref} locale="de" source="seo-landing" className={styles.button}>
                Demo anfragen<ArrowRight size={18} aria-hidden="true" />
              </TrackedDemoLink>
              <Link href={article.product.href}>Mehr erfahren</Link>
            </div>
          </aside>

          <section className={styles.related} aria-labelledby="weiterlesen">
            <h2 id="weiterlesen">Weiterlesen</h2>
            <ul>{related.map((entry) => <li key={entry.slug}><Link href={guideHref(entry.slug)}>{entry.title}<ArrowRight size={18} aria-hidden="true" /></Link></li>)}</ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function GuideHub() {
  return (
    <div className={`quinn-editorial-page ${styles.page}`}>
      <SiteHeader />
      <main id="main-content">
        <JsonLd data={breadcrumb()} />
        <div className={styles.frame}>
          <header className={styles.head}>
            <p className={styles.topic}>Ratgeber</p>
            <h1>Dokumentation in Pflege und Medizin, verständlich erklärt</h1>
            <p className={styles.answer}>Beispiele, Checklisten und Formulierungshilfen für den Alltag. Dazu Antworten auf die Frage, wo KI bei der Dokumentation hilft und wo nicht.</p>
          </header>
          {topics.map((topic) => (
            <section key={topic} className={styles.hubSection} aria-labelledby={anchor(topic)}>
              <h2 id={anchor(topic)}>{topic}</h2>
              <ul className={styles.hubList}>
                {guideArticles.filter((article) => article.topic === topic).map((article) => (
                  <li key={article.slug}>
                    <Link href={guideHref(article.slug)}>
                      <div><h3>{article.title}</h3><p>{article.description}</p></div>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
