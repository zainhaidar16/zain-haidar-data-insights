import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import {
  EDITORIAL_EASE,
  FadeUp,
  normalizePowerBi,
  SectionDivider,
} from "@/components/portfolio/EditorialMotion";
import { getProjectsPageData, getServiceDetailData } from "@/lib/public-data.functions";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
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
  const { service: s } = Route.useLoaderData();
  const profile = useSiteContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const { data: allProjectsData } = useQuery({
    queryKey: ["public-projects-service-related"],
    queryFn: () => getProjectsPageData(),
    staleTime: 5 * 60 * 1000,
  });

  if (!s) return null;

  const relatedProjects = (allProjectsData?.projects ?? []).slice(0, 3);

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
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Top Monospace Breadcrumb */}
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 pb-4 pt-8 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-mono text-mono-md text-on-surface-variant transition-colors duration-200 hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>All services</span>
          </Link>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            Services / {normalizePowerBi(s.title)}
          </span>
        </div>

        {/* Editorial Hero with Single Dominant Primary CTA */}
        <section className="border-b border-outline">
          <div className="mx-auto max-w-[1200px] px-6 pb-12 pt-4 lg:px-8">
            <FadeUp className="flex max-w-3xl flex-col items-start gap-5">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                Freelance service
              </span>
              <h1 className="font-display text-display-lg-mobile font-medium text-on-surface text-balance md:text-display-lg">
                {normalizePowerBi(s.title)}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {normalizePowerBi(s.short_description)}
              </p>
              <motion.div whileTap={{ scale: 0.98 }} className="pt-1">
                <Link
                  to="/contact"
                  search={{ intent: "freelance" }}
                  className="inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg font-semibold text-on-primary transition-colors duration-200 ease-out hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Start a project →
                </Link>
              </motion.div>
            </FadeUp>
          </div>
        </section>

        {/* 7/5 Split Body */}
        <section className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Main Content (7 cols) */}
            <div className="flex flex-col gap-12 lg:col-span-7">
              {s.full_description && (
                <div className="flex flex-col gap-3">
                  <SectionDivider className="mb-1" />
                  <h2 className="font-headline text-headline-md font-medium text-on-surface">
                    Where this <em className="italic">helps</em>
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {normalizePowerBi(s.full_description)}
                  </p>
                </div>
              )}

              {/* Deliverables */}
              <div className="flex flex-col gap-5">
                <SectionDivider className="mb-1" />
                <h2 className="font-headline text-headline-md font-medium text-on-surface">
                  What you get &amp; <em className="italic">deliverables</em>
                </h2>
                <div className="flex flex-col gap-3">
                  {deliverables.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-4 rounded-xl border border-outline bg-surface-container-low p-5"
                    >
                      <span className="shrink-0 font-mono text-mono-md text-accent tabular-nums">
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
                  <h2 className="font-headline text-headline-md font-medium text-on-surface">
                    Common problems <em className="italic">solved</em>
                  </h2>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0 font-body text-body-md text-on-surface-variant">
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
                <h2 className="font-headline text-headline-md font-medium text-on-surface">
                  How we <em className="italic">work</em>
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {processSteps.map((step, i) => (
                    <div
                      key={step.title}
                      className="flex flex-col gap-1.5 rounded-xl border border-outline bg-surface-container-low p-5"
                    >
                      <span className="font-mono text-mono-sm text-accent">
                        {String(i + 1).padStart(2, "0")} {normalizePowerBi(step.title)}
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant">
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
                  <h2 className="font-headline text-headline-md font-medium text-on-surface">
                    Frequently asked <em className="italic">questions</em>
                  </h2>
                  <div className="divide-y divide-outline border-y border-outline">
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
                            <span className="font-title text-title-md font-semibold text-on-surface">
                              {normalizePowerBi(f.question)}
                            </span>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              className={`shrink-0 text-on-surface-variant transition-transform duration-200 ${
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
                                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="pt-2.5 font-body text-body-sm text-on-surface-variant">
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

            {/* Right: Sticky Warm-Tinted Service Snapshot Card (5 cols) */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="flex flex-col gap-6 rounded-xl border border-outline bg-surface-container p-6 md:p-8">
                <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                  Service snapshot
                </h2>

                <div className="divide-y divide-outline border-y border-outline">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      Typical Timeline
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      2–4 Weeks
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      Engagement Format
                    </span>
                    <span className="font-mono text-mono-md text-on-surface">
                      Fixed-scope / Retainer
                    </span>
                  </div>
                </div>

                {!!s.technologies?.length && (
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      Core Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {s.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-outline bg-surface-container-low px-3 py-1 font-mono text-mono-sm text-on-surface"
                        >
                          {normalizePowerBi(tech)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="font-body text-body-sm text-on-surface-variant">
                  Timing and price depend on the data sources, their condition, and the agreed
                  deliverables. Scope is confirmed before work begins.
                </p>

                <div className="flex flex-col gap-3 pt-1">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={profile.calendar}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded border border-outline bg-surface-container-low px-4 py-3 font-label text-label-md font-semibold text-on-surface transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    Book a 20-min call on Calendly ↗
                  </motion.a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 py-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-200 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-success" aria-hidden="true" />
                        <span className="text-success">Copied {profile.email}</span>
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
            </aside>
          </div>
        </section>

        {/* Related Case Studies Strip */}
        {relatedProjects.length > 0 && (
          <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-4 lg:px-8">
            <SectionDivider />
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
                Related <em className="italic">case studies</em>
              </h2>
              <Link
                to="/projects"
                className="editorial-link font-mono text-mono-md text-on-surface-variant transition-colors hover:text-accent"
              >
                View all projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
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
