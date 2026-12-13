import { WorkflowSamples } from "@/components/portfolio/WorkflowSamples";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ServiceCards } from "@/components/portfolio/ServicesMarketplace";
import { FadeUp } from "@/components/portfolio/EditorialMotion";
import { getServicesPageData } from "@/lib/public-data.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  loader: () => getServicesPageData(),
  head: () =>
    pageHead(
      "Data analytics and AI automation services",
      "Power BI dashboards, data preparation, and reporting automation. Clear scope, useful deliverables, and documented handover.",
      "/services",
    ),
  component: Services,
});

const engagementSteps = [
  {
    step: "01 · DISCOVERY & SCOPE",
    detail: "Align on business questions, data sources, and fixed deliverables before work begins.",
  },
  {
    step: "02 · BUILD & ITERATE",
    detail: "Review a working example and test it against expected results and edge cases.",
  },
  {
    step: "03 · HANDOVER & DOCS",
    detail: "Get the files, validation checks and instructions to run the workflow yourself.",
  },
] as const;

function Services() {
  const { services } = Route.useLoaderData();

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Header */}
        <section className="folio-banner services relative overflow-hidden border-b border-border-hairline py-10 md:py-14 lg:py-16">
          <div className="relative mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-6 px-4 md:flex-row md:items-end md:px-6 xl:px-8">
            <FadeUp className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                SERVICES ({String(services.length).padStart(2, "0")})
              </span>
              <h1 className="font-headline text-display-lg font-semibold text-on-surface">
                Analytics &amp; automation
              </h1>
              <p className="max-w-[65ch] font-body text-body-lg text-on-surface-muted text-pretty">
                Build a dashboard, connect your data or automate a recurring task. Document,
                knowledge and CRM pilots start with sample data and a human review.
              </p>
            </FadeUp>
            <motion.div whileTap={{ scale: 0.98 }} className="service-action shrink-0">
              <img src="/editorial/plate21.svg" className="mb-5 w-full" alt="" />
              <Link
                to="/contact"
                search={{ intent: "freelance" }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-6 py-2.5 font-label text-label-lg font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
              >
                Start a project →
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Flagship & 2-Column Grid Services */}
        <section className="border-b border-border-hairline py-10 md:py-14 lg:py-16">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 xl:px-8">
            <ServiceCards services={services} />
            {!services.length && (
              <div className="rounded-xl border border-border-hairline bg-surface p-8">
                <p className="font-body text-body-md text-on-surface-muted">
                  Services are temporarily unavailable. Please try again shortly.
                </p>
              </div>
            )}
          </div>
        </section>

        <WorkflowSamples />
        {/* 3-Step Engagement Strip */}
        <section className="mx-auto w-full max-w-[1280px] px-4 py-10 md:px-6 md:py-14 lg:py-16 xl:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface-secondary p-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:p-8">
              {engagementSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`flex flex-col gap-2 ${
                    idx === 0
                      ? "pb-5 md:pb-0 md:pr-6"
                      : idx === 1
                        ? "py-5 md:px-6 md:py-0"
                        : "pt-5 md:pl-6 md:pt-0"
                  }`}
                >
                  <span className="font-mono text-mono-sm font-medium text-accent">
                    {item.step}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
