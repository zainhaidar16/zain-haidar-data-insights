import { getServicesPageData } from "@/lib/public-data.functions";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { z } from "zod";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import {
  AmbientGlassBackdrop,
  FadeUp,
  normalizePowerBi,
  SpotlightCard,
} from "@/components/portfolio/EditorialMotion";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import { enquirySchema, budgetOptions, type Enquiry } from "@/lib/enquiry";
import { submitLead } from "@/lib/leads.functions";

export const Route = createFileRoute("/contact")({
  loader: () => getServicesPageData(),
  validateSearch: (search) =>
    z.object({ intent: z.enum(["employment", "freelance"]).optional() }).parse(search),
  head: () =>
    pageHead(
      "Let’s work together",
      "Discuss an employment opportunity or a freelance data analysis, Power BI, or reporting project with Zain Haidar.",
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

const inputBaseClass =
  "w-full rounded-lg border border-border-hairline bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted/70 transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

function Contact() {
  const profile = useSiteContent();
  const { services } = Route.useLoaderData();
  const search = Route.useSearch();
  const [form, setForm] = useState<Enquiry>({ ...initial, intent: search.intent || "employment" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (search.intent) setForm((prev) => ({ ...prev, intent: search.intent! }));
  }, [search.intent]);

  const update = (name: keyof Enquiry, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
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
  ) => (
    <div className="flex flex-col gap-1.5" key={name}>
      <label htmlFor={name} className="font-label text-label-md font-medium text-on-surface">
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
        aria-describedby={errors[name] ? name + "-error" : undefined}
        className={`${inputBaseClass} ${errors[name] ? "border-error focus:border-error focus:ring-error" : ""}`}
      />
      {errors[name] && (
        <p className="font-body text-body-sm text-error" id={name + "-error"}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  async function send(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const result = enquirySchema.safeParse(form);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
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
          text: "Thank you. Your enquiry has been received. I’ll reply to the email address you provided.",
        });
        setForm({ ...initial, intent: form.intent });
      } else
        setStatus({ ok: false, text: response.error || "Please try again or email me directly." });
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
        className="relative flex-1 overflow-hidden py-14 lg:py-16"
      >
        <AmbientGlassBackdrop />
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeUp className="mb-12 flex max-w-2xl flex-col gap-3">
            <span className="font-mono text-mono-sm uppercase text-accent">GET IN TOUCH</span>
            <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface md:text-display-lg">
              Start a conversation
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Reach out regarding full-time Data Analyst / BI roles in Vienna or targeted freelance
              Power BI engagements.
            </p>
          </FadeUp>

          {/* 7/5 Split */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Form Card (7 cols) */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <SpotlightCard disableLift className="p-6 md:p-8">
                <form
                  className="flex flex-col gap-6"
                  noValidate
                  onSubmit={send}
                  ref={formRef}
                  aria-busy={sending}
                >
                <fieldset disabled={sending} className="border-0 p-0">
                  <legend className="mb-2 font-label text-label-md font-medium text-on-surface">
                    Enquiry type
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label="Enquiry type"
                    className="grid grid-cols-1 gap-1 rounded-lg border border-border-hairline bg-surface-secondary p-1 sm:grid-cols-2"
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
                          className={`relative flex cursor-pointer items-center justify-center rounded-md px-4 py-2.5 text-center font-label text-label-md transition-colors duration-150 ${
                            active
                              ? "font-medium text-on-primary"
                              : "font-medium text-on-surface-muted hover:text-on-surface"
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
                          <span className="relative z-10">{label}</span>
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
                    className={`rounded-lg border px-4 py-3 font-body text-body-sm ${
                      status.ok
                        ? "border-on-success-container/30 bg-success-container text-on-success-container"
                        : "border-on-error-container/30 bg-error-container text-on-error-container"
                    }`}
                  >
                    {status.text}
                  </div>
                )}

                <fieldset disabled={sending} className="flex flex-col gap-5 border-0 p-0">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {field("name", "Your name", "text", true, "Elena Weber")}
                    {field("email", "Email address", "email", true, "elena@company.at")}
                  </div>

                  {field("company", "Company or organisation", "text", false, "AlpenTech GmbH")}

                  {form.intent === "employment" ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {field("role", "Role title", "text", false, "Senior BI Analyst")}
                      {field("jobUrl", "Job description link", "url", false, "https://...")}
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="service"
                            className="font-label text-label-md font-medium text-on-surface"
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
                            className="font-label text-label-md font-medium text-on-surface"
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

                      {field("timeline", "Expected timeline", "text", false, "e.g. Next 4–6 weeks")}
                    </>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="message"
                      className="font-label text-label-md font-medium text-on-surface"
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
                      <p id="message-help" className="font-body text-body-sm text-on-surface-muted">
                        A short overview is enough. Please leave confidential datasets out of the
                        enquiry.
                      </p>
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

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {sending ? "Sending…" : "Send enquiry"}
                  </motion.button>
                </fieldset>
              </form>
              </SpotlightCard>
            </div>

            {/* Right: Sticky Direct Channels & Calendly Sidebar (5 cols) */}
            <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5">
              <SpotlightCard disableLift className="p-6 md:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm uppercase text-accent">
                      DIRECT CHANNELS
                    </span>
                    <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                      {profile.location} (CET)
                    </h2>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-border-hairline pt-5">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                        Direct Email
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <a
                          href={`mailto:${profile.email}`}
                          className="truncate font-mono text-mono-md text-on-surface transition-colors hover:text-accent"
                        >
                          {profile.email}
                        </a>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-hairline bg-surface text-on-surface transition-colors hover:border-accent hover:text-accent"
                        >
                          {copiedEmail ? (
                            <Check
                              size={15}
                              className="text-on-success-container"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy size={15} aria-hidden="true" />
                          )}
                        </motion.button>
                      </div>
                      {copiedEmail && (
                        <span
                          className="font-mono text-mono-sm text-on-success-container"
                          role="status"
                        >
                          Copied to clipboard
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                        Local Timezone
                      </span>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums">
                        CET (UTC+1) · Mon–Fri 09:00–18:00
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                        Response SLA
                      </span>
                      <span className="font-mono text-mono-md text-on-surface">
                        Within 24 business hours
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-border-hairline pt-4">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-accent"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-accent"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href={profile.resume}
                      download
                      className="font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-accent"
                    >
                      Download CV
                    </a>
                  </div>
                </div>
              </SpotlightCard>

              {/* Calendly Card */}
              <SpotlightCard className="p-6 md:p-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm text-on-accent-tint">
                      CALENDLY
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-muted">30 MIN</span>
                  </div>
                  <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                    Prefer a live walkthrough?
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Book a 30-minute discovery or technical interview slot directly on my calendar.
                  </p>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={profile.calendar}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-lg border border-border-hairline bg-white/80 px-4 py-2.5 font-label text-label-lg font-medium text-on-surface backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    Choose a time on Calendly ↗
                  </motion.a>
                </div>
              </SpotlightCard>
            </aside>
          </div>

          {/* Privacy Disclosure Block (#privacy) */}
          <section id="privacy" className="mt-14">
            <div className="flex flex-col gap-2.5 rounded-xl border border-border-hairline bg-surface-secondary p-6 md:p-8">
              <span className="font-mono text-mono-sm uppercase text-accent">ENQUIRY PRIVACY</span>
              <p className="max-w-3xl font-body text-body-sm text-on-surface-muted">
                The form collects the contact details and message you provide so {profile.name} can
                respond. Enquiries are stored using Supabase; access to enquiry records is
                restricted to the website administrator and they are never displayed publicly.
              </p>
              <p className="max-w-3xl font-body text-body-sm text-on-surface-muted">
                To ask about an enquiry or request its deletion, email{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-on-surface underline decoration-border-hairline underline-offset-4 hover:text-accent"
                >
                  {profile.email}
                </a>
                . Calendly and LinkedIn are external services with their own privacy policies.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
