import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ServiceCards } from "@/components/portfolio/ServicesMarketplace";
import { AmbientGlassBackdrop, FadeUp } from "@/components/portfolio/EditorialMotion";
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
    step: "01 · DISCOVERY & SCOPE",
    detail:
      "Align on business questions, data sources, and fixed deliverables before work begins.",
  },
  {
    step: "02 · BUILD & ITERATE",
    detail:
      "Rapid prototype-to-production cycles with async walkthroughs and metric validation.",
  },
  {
    step: "03 · HANDOVER & DOCS",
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
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border-hairline py-12 lg:py-16">
          <AmbientGlassBackdrop />
          <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
            <FadeUp className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-mono-sm uppercase text-accent">
                SERVICES · {String(services.length).padStart(2, "0")} CAPABILITIES
              </span>
              <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface md:text-display-lg">
                Analytical Services
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                Focused BI engineering, semantic modeling, and executive reporting engagements for
                DACH &amp; European teams.
              </p>
            </FadeUp>
            <motion.div whileTap={{ scale: 0.98 }} className="shrink-0">
              <Link
                to="/contact"
                search={{ intent: "freelance" }}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
              >
                Start a project →
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Flagship & 2-Column Grid Services */}
        <section className="border-b border-border-hairline py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-6">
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

        {/* 3-Step Engagement Strip */}
        <section className="mx-auto max-w-7xl px-6 py-14">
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
                  <span className="font-mono text-mono-sm text-accent">{item.step}</span>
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
