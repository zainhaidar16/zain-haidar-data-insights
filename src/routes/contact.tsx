import { getServicesPageData } from "@/lib/public-data.functions";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Copy } from "lucide-react";
import { z } from "zod";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import {
  normalizePowerBi,
  SpotlightCard,
} from "@/components/portfolio/EditorialMotion";
import { DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import { sanitizeEnquiryForMode } from "@/lib/positioning";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import { enquirySchema, budgetOptions, type Enquiry } from "@/lib/enquiry";
import { submitLead } from "@/lib/leads.functions";

export const Route = createFileRoute("/contact")({
  loader: () => getServicesPageData(),
  validateSearch: (search) =>
    z.object({ intent: z.enum(["employment", "freelance"]).optional(), service: z.string().optional().catch(undefined) }).parse(search),
  head: () =>
    pageHead(
      "Contact",
      "Discuss a full-time Data Analyst, BI Analyst, or Power BI Developer role, or a freelance analytics project with Zain Haidar.",
      "/contact",
    ),
  component: Contact,
});

const initial: Enquiry = {
  intent: "employment",
  name: "",
  email: "",
  company: "",
  role: "",
  jobUrl: "",
  service: "",
  timeline: "",
  budget: "",
  message: "",
  website: "",
};

const OPTIONAL_FIELDS = new Set(["company", "role", "jobUrl", "service", "budget", "timeline"]);

const inputBaseClass =
  "min-h-[48px] w-full rounded-lg border border-input-border bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted placeholder:opacity-100 transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-60";

function Contact() {
  const profile = useSiteContent();
  const { services } = Route.useLoaderData();
  const search = Route.useSearch();
  const requested = search.intent === "freelance"
    ? services.find(item => item.slug === search.service)?.title ?? ""
    : "";
  const [form, setForm] = useState<Enquiry>({ ...initial, service: requested, intent: search.intent || "employment" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [optionalOpen, setOptionalOpen] = useState(Boolean(requested));
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (search.intent) {
      setForm((prev) => ({ ...prev, intent: search.intent!, service: requested }));
    }
    if (requested) setOptionalOpen(true);
  }, [search.intent, requested]);

  const update = (name: keyof Enquiry, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev, [name]: "" };
      if (name === "intent") {
        // Switching enquiry mode clears inactive-mode field errors so hidden errors can never block.
        next.role = "";
        next.jobUrl = "";
        next.service = "";
        next.budget = "";
        next.timeline = "";
      }
      return next;
    });
    setStatus(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const field = (
    name: keyof Enquiry,
    label: string,
    type = "text",
    required = false,
    placeholder?: string,
    helpText?: string,
  ) => {
    const errorId = `${name}-error`;
    const helpId = helpText ? `${name}-help` : undefined;
    return (
      <div className="flex min-w-0 flex-col gap-1.5" key={name}>
        <label htmlFor={name} className="font-label text-label-md font-semibold text-on-surface">
          {label}
          {!required && (
            <span className="font-body font-normal text-on-surface-muted"> (optional)</span>
          )}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={form[name]}
          onChange={(event) => update(name, event.target.value)}
          maxLength={name === "email" ? 320 : name === "jobUrl" ? 1000 : 200}
          autoComplete={
            name === "name"
              ? "name"
              : name === "email"
                ? "email"
                : name === "company"
                  ? "organization"
                  : "off"
          }
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? errorId : helpId}
          className={`${inputBaseClass} ${errors[name] ? "border-error focus:border-error focus:ring-error" : ""}`}
        />
        {errors[name] ? (
          <p className="font-body text-body-sm font-medium text-error" id={errorId}>
            Error: {errors[name]}
          </p>
        ) : helpText ? (
          <p className="font-body text-body-sm text-on-surface-muted" id={helpId}>
            {helpText}
          </p>
        ) : null}
      </div>
    );
  };

  async function send(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const sanitized = sanitizeEnquiryForMode(form);
    const result = enquirySchema.safeParse(sanitized);
    if (!result.success) {
      const next: Record<string, string> = {};
      let hasOptionalError = false;
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        next[key] = issue.message;
        if (OPTIONAL_FIELDS.has(key)) hasOptionalError = true;
      }
      setErrors(next);
      if (hasOptionalError) setOptionalOpen(true);
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const response = await submitLead({ data: result.data });
      if (response.ok) {
        setStatus({
          ok: true,
          text: "Thank you. Your enquiry has been received. I will reply to the email address you provided.",
        });
        setForm({ ...initial, intent: form.intent });
        setOptionalOpen(false);
      } else {
        setStatus({
          ok: false,
          text: response.error || "Please try again or email me directly.",
        });
      }
    } catch {
      setStatus({
        ok: false,
        text: "Your message could not be sent. Please try again or email me directly. Your draft is still here.",
      });
    } finally {
      setSending(false);
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className={`relative flex-1 overflow-hidden ${DS_SECTION}`}
      >
        <div className={`${DS_CONTAINER} relative`}>
          <div className="enquiry mb-8 flex max-w-2xl flex-col gap-3 md:mb-10">
            <span className="font-mono text-mono-sm font-medium uppercase text-accent">
              CONTACT
            </span>
            <h1 className="font-headline text-display-lg font-semibold text-on-surface">
              Let’s talk.
            </h1>
            <p className="max-w-[65ch] font-body text-body-lg text-on-surface-muted text-pretty">
              Reach out about full-time Data Analyst, BI Analyst, or Power BI Developer roles in
              Austria and Europe, or a scoped freelance project.
            </p>
            <a className="form-jump lg:hidden" href="#enquiry-form">Go to the enquiry form ↓</a>
          </div>

          {/* 7/5 Split: Direct channels appear FIRST on phones, sticky sidebar on desktop */}
          <div className="grid grid-cols-1 items-start gap-8 md:gap-10 lg:grid-cols-12">
            {/* Direct Channels & Calendly (order-1 on mobile so email & LinkedIn are visible first) */}
            <aside className="order-1 flex min-w-0 flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5">
              <SpotlightCard disableLift className="p-5 md:p-8">
                <div className="flex min-w-0 flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                      DIRECT CHANNELS
                    </span>
                    <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                      {profile.location}
                    </h2>
                  </div>

                  <div className="flex min-w-0 flex-col gap-4 border-t border-border-hairline pt-4">
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-mono-sm font-medium uppercase text-on-surface-muted">
                        Direct Email
                      </span>
                      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                        <a
                          href={`mailto:${profile.email}`}
                          className="inline-flex min-h-[44px] min-w-0 flex-1 items-center break-all font-mono text-mono-md font-medium text-on-surface transition-colors hover:text-accent"
                        >
                          {profile.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-input-border bg-surface text-on-surface transition-colors hover:border-accent hover:text-accent"
                        >
                          {copiedEmail ? (
                            <Check
                              size={16}
                              className="text-on-success-container"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy size={16} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                      {copiedEmail && (
                        <span
                          className="font-mono text-mono-sm font-medium text-on-success-container"
                          role="status"
                        >
                          Copied: {profile.email}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm font-medium uppercase text-on-surface-muted">
                        Time Zone
                      </span>
                      <span className="font-mono text-mono-md font-medium text-on-surface">
                        Europe/Vienna (Vienna local time)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-border-hairline pt-3">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-accent transition-colors hover:text-accent-hover hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-on-surface-muted transition-colors hover:text-accent"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={profile.resume}
                      download
                      className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-on-surface-muted transition-colors hover:text-accent"
                    >
                      Download CV
                    </a>
                  </div>
                </div>
              </SpotlightCard>

              {/* Calendly Card */}
              <SpotlightCard disableLift className="p-5 md:p-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm font-medium text-on-accent-tint">
                      CALENDLY
                    </span>
                    <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                      30 MIN
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                    Prefer a live call?
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Book a 30-minute introductory or technical interview slot directly on my
                    calendar.
                  </p>
                  <a
                    href={profile.calendar}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-input-border bg-white/90 px-4 py-2.5 font-label text-label-lg font-semibold text-on-surface transition-colors hover:border-accent hover:text-accent"
                  >
                    Choose a time on Calendly ↗
                  </a>
                </div>
              </SpotlightCard>
            </aside>

            {/* Form Card (order-2 on mobile, right 7 cols on desktop) */}
            <div className="order-2 flex min-w-0 flex-col gap-4 lg:col-span-7">
              <SpotlightCard disableLift className="p-5 md:p-8">
                <form id="enquiry-form" tabIndex={-1}
                  className="flex flex-col gap-6"
                  noValidate
                  onSubmit={send}
                  ref={formRef}
                  aria-busy={sending}
                >
                  <fieldset disabled={sending} className="border-0 p-0">
                    <legend className="mb-2 font-label text-label-md font-semibold text-on-surface">
                      Enquiry type
                    </legend>
                    <div
                      role="radiogroup"
                      aria-label="Enquiry type"
                      className="grid grid-cols-1 gap-1.5 rounded-lg border border-input-border bg-surface-secondary p-1.5 sm:grid-cols-2"
                    >
                      {(
                        [
                          ["employment", "Employment opportunity"],
                          ["freelance", "Freelance project"],
                        ] as const
                      ).map(([value, label]) => {
                        const active = form.intent === value;
                        return (
                          <label
                            key={value}
                            className={`relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-4 py-2 text-center font-label text-label-md font-semibold transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-accent ${
                              active
                                ? "border-primary text-on-primary"
                                : "border-transparent text-on-surface-muted hover:text-on-surface"
                            }`}
                          >
                            <input
                              type="radio"
                              name="intent"
                              value={value}
                              checked={active}
                              onChange={() => update("intent", value)}
                              className="sr-only"
                            />
                            {active && (
                              <motion.span
                                layoutId="contact-intent-pill"
                                transition={{ type: "spring", stiffness: 440, damping: 34 }}
                                className="absolute inset-0 rounded-md bg-primary"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                              {active && <Check size={16} aria-hidden="true" />}
                              <span>{label}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {status && (
                    <div
                      ref={statusRef}
                      tabIndex={-1}
                      role={status.ok ? "status" : "alert"}
                      className={`rounded-lg border px-4 py-3 font-body text-body-sm font-medium ${
                        status.ok
                          ? "border-on-success-container bg-success-container text-on-success-container"
                          : "border-on-error-container bg-error-container text-on-error-container"
                      }`}
                    >
                      {status.ok ? "Sent: " : "Error: "}
                      {status.text}
                    </div>
                  )}

                  <fieldset disabled={sending} className="flex flex-col gap-5 border-0 p-0">
                    {/* Core Required Fields: always visible */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {field("name", "Your name", "text", true, "Elena Weber")}
                      {field("email", "Email address", "email", true, "elena@company.at")}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="font-label text-label-md font-semibold text-on-surface"
                      >
                        {form.intent === "employment"
                          ? "Tell me about the opportunity"
                          : "Tell me about the data problem"}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        minLength={10}
                        maxLength={5000}
                        placeholder={
                          form.intent === "employment"
                            ? "Share team context, location/remote setup, or key responsibilities..."
                            : "Share your data sources, reporting goals, or current bottlenecks..."
                        }
                        value={form.message}
                        onChange={(event) => update("message", event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : "message-help"}
                        className={`${inputBaseClass} ${errors.message ? "border-error focus:border-error focus:ring-error" : ""}`}
                      />
                      {errors.message ? (
                        <p id="message-error" className="font-body text-body-sm text-error">
                          {errors.message}
                        </p>
                      ) : (
                        <p
                          id="message-help"
                          className="font-body text-body-sm text-on-surface-muted"
                        >
                          Minimum 10 characters. A short overview is enough; please leave
                          confidential datasets out of the enquiry.
                        </p>
                      )}
                    </div>

                    {/* Accessible Disclosure for Optional Context Fields */}
                    <div className="rounded-lg border border-border-hairline bg-surface-secondary/50">
                      <button
                        type="button"
                        aria-expanded={optionalOpen}
                        aria-controls="optional-enquiry-fields"
                        onClick={() => setOptionalOpen((prev) => !prev)}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-left font-label text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-secondary"
                      >
                        <span>
                          {form.intent === "employment"
                            ? "Add optional role details (company, title, job link)"
                            : "Add optional project details (company, area, budget, timeline)"}
                        </span>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`shrink-0 text-on-surface-muted transition-transform duration-150 ${
                            optionalOpen ? "rotate-180 text-accent" : ""
                          }`}
                        />
                      </button>

                      {optionalOpen && (
                        <div
                          id="optional-enquiry-fields"
                          className="flex flex-col gap-5 border-t border-border-hairline p-4"
                        >
                          {field(
                            "company",
                            "Company or organisation",
                            "text",
                            false,
                            "AlpenTech GmbH",
                          )}

                          {form.intent === "employment" ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                              {field("role", "Role title", "text", false, "BI Analyst")}
                              {field(
                                "jobUrl",
                                "Job description link",
                                "url",
                                false,
                                "https://...",
                                "Optional link starting with https:// or http://.",
                              )}
                            </div>
                          ) : (
                            <>
                              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div className="flex flex-col gap-1.5">
                                  <label
                                    htmlFor="service"
                                    className="font-label text-label-md font-semibold text-on-surface"
                                  >
                                    Area of work{" "}
                                    <span className="font-body font-normal text-on-surface-muted">
                                      (optional)
                                    </span>
                                  </label>
                                  <select
                                    id="service"
                                    name="service"
                                    value={form.service}
                                    onChange={(event) => update("service", event.target.value)}
                                    className={inputBaseClass}
                                  >
                                    <option value="">Choose an area</option>
                                    {services.map((service) => (
                                      <option key={service.id} value={service.title}>
                                        {normalizePowerBi(service.title)}
                                      </option>
                                    ))}
                                    <option value="Something else">Something else</option>
                                  </select>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  <label
                                    htmlFor="budget"
                                    className="font-label text-label-md font-semibold text-on-surface"
                                  >
                                    Budget range{" "}
                                    <span className="font-body font-normal text-on-surface-muted">
                                      (optional)
                                    </span>
                                  </label>
                                  <select
                                    id="budget"
                                    name="budget"
                                    value={form.budget}
                                    onChange={(event) => update("budget", event.target.value)}
                                    className={inputBaseClass}
                                  >
                                    <option value="">Prefer to discuss</option>
                                    {budgetOptions.map((option) => (
                                      <option key={option.value} value={option.value}>
                                        {option.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>

                              {field(
                                "timeline",
                                "Expected timeline",
                                "text",
                                false,
                                "e.g. Next 4–6 weeks",
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Anti-spam honeypot: visually and semantically hidden */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(event) => update("website", event.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {sending ? "Sending…" : "Send enquiry"}
                    </button>
                  </fieldset>
                </form>
              </SpotlightCard>
            </div>
          </div>

          {/* Privacy Disclosure Block (#privacy) */}
          <section id="privacy" className="mt-12 scroll-mt-24">
            <div className="flex flex-col gap-2.5 rounded-xl border border-border-hairline bg-surface-secondary p-6 md:p-8">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                ENQUIRY PRIVACY
              </span>
              <p className="max-w-[65ch] font-body text-body-sm text-on-surface-muted">
                The form collects the contact details and message you provide so {profile.name} can
                respond. Enquiries are stored using Supabase; access to enquiry records is
                restricted to the website administrator and they are never displayed publicly.
              </p>
              <p className="max-w-[65ch] font-body text-body-sm text-on-surface-muted">
                To ask about an enquiry or request its deletion, email{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-on-surface underline decoration-border-hairline underline-offset-4 hover:text-accent"
                >
                  {profile.email}
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
