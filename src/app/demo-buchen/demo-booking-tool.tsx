"use client";

import { useRef, useState } from "react";
import { parseDemoSegment, type DemoSegment } from "@/app/demo-buchen/demo-segment";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackPublicConversion } from "@/lib/consent-aware-events";

type DemoForm = {
  firstName: string;
  lastName: string;
  email: string;
  organisation: string;
  interest: string;
  consent: boolean;
  segment: DemoSegment;
};

function createInitialForm(initialInterest = "", initialSegment: DemoSegment = ""): DemoForm {
  return {
  firstName: "",
  lastName: "",
  email: "",
  organisation: "",
  interest: initialInterest,
  segment: initialSegment,
  consent: false
  };
}

const workflows = [
  "Pflegeaufnahme und SIS",
  "Pflege- oder Beratungsdokumentation",
  "Übergabe und fachliche Prüfung",
  "Medizinischer Dokumentationsablauf",
  "Pilot und Preisrahmen",
  "Standortangebot und Einführung",
  "Träger- oder Verbundlösung",
  "Anderer dokumentationsnaher Ablauf"
];

export function DemoBookingTool({ initialInterest = "", initialSegment = "", heading = "Demo anfragen" }: { initialInterest?: string; initialSegment?: DemoSegment; heading?: string }) {
  const [form, setForm] = useState<DemoForm>(() => createInitialForm(initialInterest, initialSegment));
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const hasTrackedStart = useRef(false);
  const hasTrackedValidationError = useRef(false);

  const canSubmit = Boolean(
    form.firstName && form.lastName && form.email && form.organisation && form.interest.trim().length >= 5 && form.consent
  );

  function updateForm<T extends keyof DemoForm>(field: T, value: DemoForm[T]) {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackPublicConversion("demo_form_started", { locale: "de", source: "demo-buchen", segment: form.segment || "general" });
    }
    hasTrackedValidationError.current = false;
    setForm((current) => ({ ...current, [field]: value }));
  }

  function trackValidationError() {
    if (hasTrackedValidationError.current) return;
    hasTrackedValidationError.current = true;
    trackPublicConversion("demo_form_validation_error", { locale: "de", source: "demo-buchen", segment: form.segment || "general" });
  }

  async function submitDemo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || status === "submitting") return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, interest: form.segment ? `[${form.segment === "care" ? "Pflege / Care" : "Medizin / Medicine"}] ${form.interest}` : form.interest, segment: form.segment || "general", locale: "de", source: "demo-buchen", website: "" })
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true || result?.staging === true) throw new Error("Persistence not confirmed");
      trackPublicConversion("demo_form_submitted", { locale: "de", source: "demo-buchen", segment: form.segment || "general" });
      setSubmitted(true);
      setStatus("idle");
    } catch {
      trackPublicConversion("demo_form_failed", { locale: "de", source: "demo-buchen", segment: form.segment || "general" });
      setStatus("error");
    }
  }

  if (submitted) {
    return (
      <div className="quinn-demo-form quinn-demo-success">
        <div className="flex h-12 w-12 items-center justify-center">
          <Check className="h-5 w-5 text-[#1E6B72]" />
        </div>
        <h2 className="mt-6 text-3xl font-semibold leading-tight text-foreground">Anfrage angekommen.</h2>
        <p className="mt-4 text-sm leading-7 text-secondary-foreground">
          Danke, {form.firstName}. Can prüft Ihre Anfrage für {form.organisation} persönlich und meldet sich mit einem passenden nächsten Schritt.
        </p>
        <Button type="button" variant="outline" className="mt-6" onClick={() => { setSubmitted(false); setStatus("idle"); setForm(createInitialForm(initialInterest, initialSegment)); hasTrackedStart.current = false; hasTrackedValidationError.current = false; }}>
          Neue Anfrage starten
        </Button>
      </div>
    );
  }

  return (
    <div className="quinn-demo-form">
      <h2 className="quinn-demo-form-title">
        {heading}
      </h2>
      <p className="quinn-demo-form-note">
        In 15 Minuten sehen Sie einen fiktiven Produktfluss und klären, ob Quinn zu Ihrem Ablauf passt.
      </p>
      <p className="quinn-demo-data-note">
        Bitte keine echten Bewohner-, Patienten- oder Gesundheitsdaten eintragen. Ziel: persönliche Rückmeldung innerhalb von zwei Werktagen.
      </p>

      <form className="mt-7 space-y-4" onSubmit={submitDemo} onInvalidCapture={trackValidationError}>
        <p className="text-right text-xs text-muted-foreground">* Pflichtfelder</p>
        <label className="block space-y-2 text-sm font-medium text-secondary-foreground">
          Bereich (optional)
          <select name="segment" value={form.segment} onChange={(event) => updateForm("segment", parseDemoSegment(event.target.value))} className="h-11 w-full rounded-[10px] border border-[#D7D2CC] bg-white px-3 text-sm">
            <option value="">Allgemeine Anfrage / keine Vorwahl</option>
            <option value="care">Pflege</option>
            <option value="medicine">Medizin</option>
          </select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-secondary-foreground">
            Vorname <span aria-hidden="true">*</span>
            <Input value={form.firstName} onChange={(event) => updateForm("firstName", event.target.value)} placeholder="z. B. Maya" autoComplete="given-name" required />
          </label>
          <label className="space-y-2 text-sm font-medium text-secondary-foreground">
            Nachname <span aria-hidden="true">*</span>
            <Input value={form.lastName} onChange={(event) => updateForm("lastName", event.target.value)} placeholder="z. B. Weber" autoComplete="family-name" required />
          </label>
        </div>
        <label className="space-y-2 text-sm font-medium text-secondary-foreground">
          Geschäftliche E-Mail <span aria-hidden="true">*</span>
          <Input value={form.email} onChange={(event) => updateForm("email", event.target.value)} type="email" placeholder="name@organisation.de" autoComplete="email" required />
        </label>
        <label className="space-y-2 text-sm font-medium text-secondary-foreground">
          Organisation <span aria-hidden="true">*</span>
          <Input value={form.organisation} onChange={(event) => updateForm("organisation", event.target.value)} placeholder="Pflegeeinrichtung oder Praxis" autoComplete="organization" required />
        </label>
        <label className="space-y-2 text-sm font-medium text-secondary-foreground">
          Welchen Ablauf möchten Sie ansehen? <span aria-hidden="true">*</span>
          <span className="relative block">
            <select value={form.interest} onChange={(event) => updateForm("interest", event.target.value)} className="h-11 w-full appearance-none rounded-[10px] border border-[#D7D2CC] bg-white px-3 pr-9 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required>
              <option value="">Ablauf auswählen</option>
              {workflows.map((workflow) => <option key={workflow}>{workflow}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-foreground" />
          </span>
        </label>
        <label className="flex items-start gap-3 text-[11px] leading-5 text-secondary-foreground">
          <input type="checkbox" checked={form.consent} onChange={(event) => updateForm("consent", event.target.checked)} className="mt-1 h-4 w-4 rounded border-border accent-[#1E6B72]" required />
          <span>
            Ich bin damit einverstanden, dass Quinn mich zu dieser Demo-Anfrage kontaktiert. Die Verarbeitung erfolgt gemäß der <Link href="/datenschutz" className="font-medium text-foreground underline underline-offset-4">Datenschutzerklärung</Link>.
          </span>
        </label>
        {status === "error" ? (
          <p role="alert" className="rounded-xl border border-[#F2C4C4] bg-[#FFF7F7] px-3 py-2 text-xs font-medium leading-5 text-[#9F1D1D]">
            Die Anfrage konnte gerade nicht gespeichert werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.
          </p>
        ) : null}
        <Button type="submit" size="lg" className="h-11 w-full justify-between px-4 text-sm" disabled={status === "submitting"}>
          {status === "submitting" ? "Anfrage wird gesendet …" : "15-minütige Demo anfragen"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
