import type { Metadata } from "next";

import { buildSeoAlternates } from "@/content/public-site";
import { Cookie, Lock, Settings, Shield } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  alternates: buildSeoAlternates("/en/cookies"),
  title: "Cookie notice | Quinn",
  description: "Information about cookies and comparable technologies at Quinn."
};

const cookieGroups = [
  {
    name: "Necessary cookies",
    purpose: "Login session, authentication, protection of protected areas and technical provision.",
    examples: "Supabase Auth cookies with sb prefix, Next.js/session and security mechanisms",
    legalBasis: "Required to provide the service"
  },
  {
    name: "Backup copy of running recordings",
    purpose: "Protection against data loss if the browser crashes or is closed during a recording.",
    examples: "Browser storage IndexedDB (quinn-recordings), unencrypted; deleted after storing, when discarded, after confirmation at sign-out, otherwise at the next opening after 24 hours",
    legalBasis: "Required to provide the service"
  },
  {
    name: "Analytics",
    purpose: "Product metrics and usage analysis only when the function is enabled and a suitable legal basis exists.",
    examples: "Vercel Web Analytics; enabled only after consent to the Analytics category",
    legalBasis: "Consent; disabled until consent is given"
  }
];

const notes = [
  {
    title: "No marketing cookies in the current base setup",
    body:
      "No classic marketing or tracking pixels such as gtag, PostHog or Meta Pixel are actively integrated in the visible code. If such services are added later, banners, provider lists and consents must be adjusted."
  },
  {
    title: "Technically necessary storage",
    body:
      "Cookies are used for protected app areas to recognise users and keep sessions secure. Without these cookies, the application cannot be used properly."
  },
  {
    title: "Browser settings",
    body:
      "Users can delete or block cookies in the browser. This may mean that login, upload, export or other protected functions no longer work."
  },
  {
    title: "Changes",
    body:
      "This notice must be updated as soon as new analytics, marketing, support or payment providers are integrated."
  }
];

const iconCards = [
  { label: "Login", value: "Sessions and protected areas", icon: Lock },
  { label: "Security", value: "Abuse protection and stability", icon: Shield },
  { label: "Settings", value: "Browser controls local storage", icon: Settings },
  { label: "Cookies", value: "No marketing cookies in the base setup", icon: Cookie }
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold text-muted-foreground">{children}</p>;
}

export default function CookiesPage() {
  return (
    <main className="quinn-editorial-page min-h-screen bg-white text-foreground">
      <SiteHeader locale="en" />

      <section className="quinn-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="max-w-xl">
            <Eyebrow>Cookie notice</Eyebrow>
            <h1 className="mt-5 quinn-h2">Cookies and local storage</h1>
            <p className="mt-5 text-base leading-7 text-secondary-foreground">
              In the base setup, Quinn mainly uses technically necessary cookies for login and protected app areas.
              Vercel Web Analytics is loaded only after consent to the Analytics category; marketing services are not
              active.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">Last updated: December 2026</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {iconCards.map((item) => {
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
            <Eyebrow>Categories</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
              Which storage is intended.
            </h2>
          </div>
          <div className="overflow-hidden border-t border-border bg-white">
            {cookieGroups.map((group) => (
              <div key={group.name} className="border-b border-border p-5 last:border-b-0">
                <h3 className="text-xl font-semibold text-foreground">{group.name}</h3>
                <dl className="mt-4 grid gap-4 text-sm leading-6 sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold text-foreground">Purpose</dt>
                    <dd className="mt-1 text-secondary-foreground">{group.purpose}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Examples</dt>
                    <dd className="mt-1 text-secondary-foreground">{group.examples}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Basis</dt>
                    <dd className="mt-1 text-secondary-foreground">{group.legalBasis}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="quinn-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <Eyebrow>Notes</Eyebrow>
            <h2 className="mt-5 quinn-h2">Control remains transparent.</h2>
          </div>
          <div className="space-y-8">
            {notes.map((section) => (
              <section key={section.title}>
                <h3 className="text-xl font-semibold text-foreground">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary-foreground">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter locale="en" />
    </main>
  );
}
