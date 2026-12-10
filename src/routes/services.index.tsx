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
      "Freelance data services",
      "Power BI dashboards, data preparation, and reporting automation. Clear scope, useful deliverables, and documented handover.",
      "/services",
    ),
  component: Services,
});

const engagementSteps = [
  {
    step: "01 Discovery & Scope",
    detail:
      "Align on business questions, data sources, and fixed deliverables before work begins.",
  },
  {
    step: "02 Build & Iterate",
    detail:
      "Rapid prototype-to-production cycles with async walkthroughs and metric validation.",
  },
  {
    step: "03 Handover & Docs",
    detail:
      "Cleanly documented DAX, SQL, and refresh schedules so your team owns the system.",
  },
] as const;

function Services() {
  const { services } = Route.useLoaderData();

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Editorial Hero */}
        <section className="border-b border-outline">
          <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
            <FadeUp className="flex max-w-3xl flex-col items-start gap-5">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                Freelance services
              </span>
              <h1 className="font-display text-display-lg-mobile font-medium text-on-surface text-balance md:text-display-lg">
                Make your data <em className="italic text-accent">easier to work with.</em>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Focused help with dashboards, data preparation, and repeatable reporting. We start
                with the decision you need to make, then agree the scope and deliverables.
              </p>
              <motion.div whileTap={{ scale: 0.98 }} className="pt-1">
                <Link
                  to="/contact"
                  search={{ intent: "freelance" }}
                  className="inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 font-label text-label-lg font-semibold text-on-primary transition-colors duration-200 ease-out hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Start a project →</span>
                </Link>
              </motion.div>
            </FadeUp>
          </div>
        </section>

        {/* Flagship & Grid Services */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
          <ServiceCards services={services} />
          {!services.length && (
            <div className="rounded-xl border border-outline bg-surface-container-low p-8">
              <p className="font-body text-body-md text-on-surface-variant">
                Services are temporarily unavailable. Please try again shortly.
              </p>
            </div>
          )}
        </section>

        {/* 3-Step Horizontal Engagement Strip */}
        <section className="mx-auto max-w-[1200px] px-6 pb-16 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 gap-6 divide-y divide-outline rounded-xl border border-outline bg-surface-container-low p-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:p-8">
              {engagementSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`flex flex-col gap-1.5 ${
                    idx === 0
                      ? "pt-1 md:pr-6 md:pt-0"
                      : idx === 1
                        ? "pt-5 md:px-6 md:pt-0"
                        : "pt-5 md:pl-6 md:pt-0"
                  }`}
                >
                  <span className="font-mono text-mono-md text-accent">{item.step}</span>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.detail}</p>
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
