import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, HelpCircle, ShieldCheck, Target } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TrackedDemoLink } from "@/components/analytics/tracked-demo-link";
import styles from "./seo-landing-page.module.css";
import { buildDemoHref, type DemoIntent } from "@/lib/demo-intent";

type SeoLandingPageProps = {
  locale?: "de" | "en";
  demoIntent?: DemoIntent;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: Route;
  points: string[];
  problemTitle?: string;
  problemDescription?: string;
  problemItems?: string[];
  workflowTitle: string;
  workflowDescription: string;
  workflow: Array<{ title: string; description: string }>;
  proofTitle: string;
  proofDescription: string;
  proofPoints: string[];
  metricsTitle?: string;
  metricsDescription?: string;
  metrics?: ReadonlyArray<{ label: string; description: string }>;
  faqTitle?: string;
  faqs?: ReadonlyArray<{ question: string; answer: string }>;
  footerTitle: string;
  footerDescription: ReactNode;
};

export function SeoLandingPage({
  locale = "de",
  demoIntent,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  secondaryHref,
  points,
  problemTitle,
  problemDescription,
  problemItems = [],
  workflowTitle,
  workflowDescription,
  workflow,
  proofTitle,
  proofDescription,
  proofPoints,
  metricsTitle,
  metricsDescription,
  metrics = [],
  faqTitle,
  faqs = [],
  footerTitle,
  footerDescription
}: SeoLandingPageProps) {
  const demoHref = buildDemoHref(locale, demoIntent);
  const labels = locale === "de"
    ? {
        reviewWorkflow: "Prüfbarer Ablauf",
        humanApproval: "Freigabe durch Fachkraft",
        workflow: "Ablauf",
        metrics: "Messwerte im Pilot",
        pilotReady: "Bereit für einen kontrollierten Pilot"
      }
    : {
        reviewWorkflow: "Review-first workflow",
        humanApproval: "Human approval",
        workflow: "Workflow",
        metrics: "Pilot metrics",
        pilotReady: "Ready for a controlled pilot"
      };

  return (
    <main className={`quinn-editorial-page ${styles.page}`}>
      <SiteHeader locale={locale} />
      <section className={`${styles.frame} ${styles.hero}`}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>
            {title}
          </h1>
          <p className={styles.intro}>{description}</p>
          <div className={styles.actions}>
            <TrackedDemoLink href={demoHref} locale={locale} source="seo-landing" className="taste-button">
              {primaryCta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </TrackedDemoLink>
            <Link href={secondaryHref} className="taste-link">{secondaryCta}</Link>
          </div>
        </div>
        <div className={styles.review}>
          <div className={styles.reviewBody}>
            <div className={styles.reviewHeading}>
              <div>
                <p className={styles.wordmark}>Quinn</p>
                <h2 className={styles.reviewTitle}>{labels.reviewWorkflow}</h2>
              </div>
              <span className={styles.approval}>{labels.humanApproval}</span>
            </div>
            <div className={styles.reviewPoints}>
              {points.map((point) => (
                <div key={point} className={styles.reviewPoint}>
                  <CheckCircle2 className={styles.check} />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {problemTitle ? (
        <section className={styles.section}>
          <div className={`${styles.frame} ${styles.split}`}>
            <div>
              <p className={styles.eyebrow}>Problem</p>
              <h2 className={styles.heading}>{problemTitle}</h2>
              {problemDescription ? <p className={styles.description}>{problemDescription}</p> : null}
            </div>
            <div className={styles.entries}>
              {problemItems.map((item) => (
                <div key={item} className={styles.entry}>
                  <Target className={styles.icon} />
                  <p className={styles.entryText}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles.section}>
        <div className={`${styles.frame} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>{labels.workflow}</p>
            <h2 className={styles.heading}>{workflowTitle}</h2>
            <p className={styles.description}>{workflowDescription}</p>
          </div>
          <div className={styles.entries}>
            {workflow.map((item) => (
              <article key={item.title} className={styles.entry}>
                <BadgeCheck className={styles.icon} />
                <h3 className={styles.entryTitle}>{item.title}</h3>
                <p className={styles.entryText}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.section}`}>
        <div className={styles.split}>
          <div>
            <ShieldCheck className={styles.icon} />
            <h2 className={styles.heading}>{proofTitle}</h2>
            <p className={styles.description}>{proofDescription}</p>
          </div>
          <div className={styles.entries}>
            {proofPoints.map((point) => (
              <div key={point} className={styles.proofPoint}>
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {metricsTitle ? (
        <section className={styles.section}>
          <div className={styles.frame}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>{labels.metrics}</p>
              <h2 className={styles.heading}>{metricsTitle}</h2>
              {metricsDescription ? <p className={styles.description}>{metricsDescription}</p> : null}
            </div>
            <div className={styles.metrics}>
              {metrics.map((metric) => (
                <article key={metric.label} className={styles.entry}>
                  <h3 className={styles.entryTitle}>{metric.label}</h3>
                  <p className={styles.entryText}>{metric.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {faqTitle ? (
        <section className={`${styles.frame} ${styles.section}`}>
          <div className={styles.split}>
            <div>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 className={styles.heading}>{faqTitle}</h2>
            </div>
            <div className={styles.entries}>
              {faqs.map((faq) => (
                <article key={faq.question} className={styles.entry}>
                  <HelpCircle className={styles.icon} />
                  <h3 className={styles.entryTitle}>{faq.question}</h3>
                  <p className={styles.entryText}>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.closing}`}>
        <div className={`${styles.frame} ${styles.closingLayout}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>{labels.pilotReady}</p>
            <h2 className={styles.heading}>{footerTitle}</h2>
            <p className={styles.description}>{footerDescription}</p>
          </div>
          <TrackedDemoLink href={demoHref} locale={locale} source="seo-landing" className="taste-button">{primaryCta}</TrackedDemoLink>
        </div>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
