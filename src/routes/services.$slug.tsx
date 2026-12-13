import { coverFor } from "@/components/portfolio/covers";
import { useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import {
  FadeUp,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
  SpotlightCard,
  STUDIO_EASE,
} from "@/components/portfolio/EditorialMotion";
import { getServiceDetailData } from "@/lib/public-data.functions";
import { SERVICE_EVIDENCE_NOTES } from "@/lib/project-discovery";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const aliases = new Map([
      ["data-analysis-reporting", "power-bi-dashboards"],
      ["sql-data-analysis", "etl-data-cleaning"],
      ["analytics-web-solutions", "ai-knowledge-assistants"],
      ["forecasting-trend-analysis", "power-bi-dashboards"],
      ["data-cleaning", "etl-data-cleaning"],
      ["report-automation", "dashboard-automation"],
    ]);
    const slug = aliases.get(params.slug);
    if (slug) throw redirect({ to: "/services/$slug", params: { slug }, statusCode: 301 });
    const data = await getServiceDetailData({ data: { slug: params.slug } });
    if (!data.service) throw notFound();
    return data;
  },
  head: ({ loaderData }) =>
    loaderData?.service
      ? pageHead(
          loaderData.service.title,
          loaderData.service.short_description,
          "/services/" + loaderData.service.slug,
        )
      : {},
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service: s, relatedProjects } = Route.useLoaderData();
  const profile = useSiteContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  if (!s) return null;

  const evidenceNote = SERVICE_EVIDENCE_NOTES[s.slug];

  const deliverables = s.deliverables?.length
    ? s.deliverables
    : [
        "The agreed analysis, report, or workflow files.",
        "Documented assumptions, validation checks, and operating instructions.",
        "A walkthrough and agreed review stage.",
      ];

  const processSteps = s.process_steps?.length
    ? s.process_steps
    : [
        {
          title: "Discovery & Scope",
          description: "Audit your data sources and lock down the exact KPIs to ship.",
        },
        {
          title: "Build & Iterate",
          description: "Model data, validate numbers, and refine layout with async walkthroughs.",
        },
        {
          title: "Handover & Docs",
          description: "Publish with refresh schedules and clear documentation for your team.",
        },
      ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Top Monospace Breadcrumb */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-4 pt-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-muted transition-colors duration-150 hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>All services</span>
          </Link>
          <span className="font-mono text-mono-sm text-on-surface-muted">
            Services / {normalizePowerBi(s.title)}
          </span>
        </div>

        {/* Hero with Single Dominant Primary CTA */}
        <section className="folio-banner offering relative overflow-hidden border-b border-border-hairline">
          <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-4">
            <div className="case-heading">
              <FadeUp className="flex max-w-3xl flex-col items-start gap-5">
                <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm uppercase text-on-accent-tint">
                  Freelance service
                </span>
                <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface text-balance md:text-display-lg">
                  {normalizePowerBi(s.title)}
                </h1>
                <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                  {normalizePowerBi(s.short_description)}
                </p>
                <motion.div whileTap={{ scale: 0.98 }} className="pt-1">
                  <Link
                    to="/contact"
                    search={{ intent: "freelance" }}
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    Start a project →
                  </Link>
                </motion.div>
              </FadeUp>
              {coverFor(s.slug) && <img className="case-art" alt="" src={coverFor(s.slug)} />}
            </div>
          </div>
        </section>

        {/* 7/5 Split Body */}
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Main Content (7 cols) */}
            <div className="flex flex-col gap-12 lg:col-span-7">
              {(s.full_description || evidenceNote) && (
                <div className="flex flex-col gap-3">
                  <SectionDivider className="mb-1" />
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Where this helps
                  </h2>
                  {s.full_description && (
                    <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                      {normalizePowerBi(s.full_description)}
                    </p>
                  )}
                  {evidenceNote && (
                    <p className="max-w-[65ch] rounded-lg border border-border-hairline bg-surface-secondary p-4 font-body text-body-sm text-on-surface">
                      {evidenceNote}
                    </p>
                  )}
                </div>
              )}

              {/* Deliverables */}
              <div className="flex flex-col gap-5">
                <SectionDivider className="mb-1" />
                <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                  What you get &amp; deliverables
                </h2>
                <div className="flex flex-col gap-3">
                  {deliverables.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-4 rounded-xl border border-border-hairline bg-surface p-5"
                    >
                      <span className="shrink-0 font-mono text-mono-sm text-accent tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="font-body text-body-md text-on-surface">
                        {normalizePowerBi(item)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Problems Solved */}
              {!!s.problems_solved?.length && (
                <div className="flex flex-col gap-4">
                  <SectionDivider className="mb-1" />
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Common problems solved
                  </h2>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0 font-body text-body-md text-on-surface-muted">
                    {s.problems_solved.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-mono text-accent" aria-hidden="true">
                          —
                        </span>
                        <span>{normalizePowerBi(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 3-Step Process */}
              <div className="flex flex-col gap-4">
                <SectionDivider className="mb-1" />
                <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                  How we work
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {processSteps.map((step, i) => (
                    <div
                      key={step.title}
                      className="flex flex-col gap-1.5 rounded-xl border border-border-hairline bg-surface p-5"
                    >
                      <span className="font-mono text-mono-sm text-accent">
                        {String(i + 1).padStart(2, "0")} {normalizePowerBi(step.title)}
                      </span>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {normalizePowerBi(step.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Animated FAQ Accordion */}
              {!!s.faq?.length && (
                <div className="flex flex-col gap-4">
                  <SectionDivider className="mb-1" />
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Frequently asked questions
                  </h2>
                  <div className="divide-y divide-border-hairline border-y border-border-hairline">
                    {s.faq.map((f, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={f.question} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <span className="font-headline text-headline-sm font-medium text-on-surface">
                              {normalizePowerBi(f.question)}
                            </span>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              className={`shrink-0 text-on-surface-muted transition-transform duration-200 ${
                                isOpen ? "rotate-180 text-accent" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.24, ease: STUDIO_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="pt-2.5 font-body text-body-sm text-on-surface-muted">
                                  {normalizePowerBi(f.answer)}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Sticky Service Snapshot Card (5 cols) */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              <SpotlightCard disableLift className="p-6 md:p-8">
                <div className="flex flex-col gap-6">
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Service snapshot
                  </h2>

                  <div className="divide-y divide-border-hairline border-y border-border-hairline">
                    <div className="flex items-center justify-between gap-4 py-3.5">
                      <span className="font-mono text-mono-sm font-medium uppercase text-on-surface-muted">
                        Timeline
                      </span>
                      <span className="font-mono text-mono-md font-medium text-on-surface">
                        Confirmed per scope
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3.5">
                      <span className="font-mono text-mono-sm font-medium uppercase text-on-surface-muted">
                        Engagement Format
                      </span>
                      <span className="font-mono text-mono-md font-medium text-on-surface">
                        Scoped project or advisory
                      </span>
                    </div>
                  </div>

                  {!!s.technologies?.length && (
                    <div className="flex flex-col gap-2.5">
                      <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                        Core Stack
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {s.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm text-on-surface transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                          >
                            {normalizePowerBi(tech)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="font-body text-body-sm text-on-surface-muted">
                    Timing and price depend on the data sources, their condition, and the agreed
                    deliverables. Scope is confirmed before work begins.
                  </p>

                  <div className="flex flex-col gap-3 pt-1">
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={profile.calendar}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-border-hairline bg-white/80 px-4 py-2.5 font-label text-label-md font-medium text-on-surface backdrop-blur-sm transition-colors duration-150 hover:border-accent hover:text-accent"
                    >
                      Book a 20-min call on Calendly ↗
                    </motion.a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-2 py-1 font-mono text-mono-sm text-on-surface-muted transition-colors duration-150 hover:text-accent"
                    >
                      {copied ? (
                        <>
                          <Check
                            size={14}
                            className="text-on-success-container"
                            aria-hidden="true"
                          />
                          <span className="text-on-success-container">Copied {profile.email}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>{profile.email}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </aside>
          </div>
        </section>

        {/* Related Case Studies Strip */}
        {relatedProjects.length > 0 && (
          <section className="mx-auto w-full max-w-[1280px] px-4 pb-12 pt-4 md:px-6 md:pb-16 xl:px-8">
            <SectionDivider />
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                Related case studies
              </h2>
              <Link
                to="/projects"
                className="editorial-link inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-on-surface-muted transition-colors hover:text-accent"
              >
                View all projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {relatedProjects.map((item) => (
                <ProjectCard key={item.id} project={item} compact />
              ))}
            </div>
          </section>
        )}

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
