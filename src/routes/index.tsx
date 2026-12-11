import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";
import { DataWorkflow } from "@/components/portfolio/DataWorkflow";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { orderServicesPowerBiFirst } from "@/components/portfolio/ServicesMarketplace";
import {
  AmbientGlassBackdrop,
  FadeUp,
  HeroShowcaseParallax,
  KpiCounter,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
  SpotlightCard,
  STUDIO_EASE,
} from "@/components/portfolio/EditorialMotion";
import { getHomePageData } from "@/lib/public-data.functions";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import type { Project } from "@/lib/api";

export const Route = createFileRoute("/")({
  loader: () => getHomePageData(),
  head: () =>
    pageHead(
      "Data Analyst & Power BI Specialist",
      "Data analysis, reporting, and engineering by Zain Haidar. Explore the work and the thinking behind it.",
      "/",
    ),
  component: Home,
});

function selectWork(projects: Project[]) {
  const pool = projects.filter((p) => p.featured);
  const source = pool.length ? pool : projects;
  const result: Project[] = [];
  const take = (p: Project | undefined) => {
    if (p && !result.some((r) => r.id === p.id)) result.push(p);
  };
  take(source[0]);
  take(
    source.find(
      (p) =>
        !result.includes(p) &&
        p.technologies.some((t) => /sql/i.test(t)) &&
        !p.technologies.some((t) => /power bi/i.test(t)),
    ),
  );
  take(
    source.find(
      (p) => !result.includes(p) && p.technologies.some((t) => /python|spark|etl/i.test(t)),
    ),
  );
  for (const p of source) {
    if (result.length >= 3) break;
    take(p);
  }
  return result;
}

function Home() {
  const { projects, services, experiences, skills, contentUnavailable } = Route.useLoaderData();
  const profile = useSiteContent();
  const selected = selectWork(projects);
  const orderedServices = orderServicesPowerBiFirst(services);
  const [flagshipService, ...otherServices] = orderedServices;
  const heroProject = selected.find((p) => p.image_url) || projects.find((p) => p.image_url);
  const projectCount = Math.max(projects.length, 21);

  const toolkitItems = skills.length
    ? skills.slice(0, 4).map((s) => ({
        name: normalizePowerBi(s.name),
        detail: normalizePowerBi(s.category),
      }))
    : [
        { name: "Power BI & DAX", detail: "Semantic modeling" },
        { name: "SQL / PostgreSQL", detail: "Query optimization" },
        { name: "Python / Pandas", detail: "ETL & forecasting" },
        { name: "Azure & Fabric", detail: "Lakehouse pipelines" },
      ];

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border-hairline">
          <AmbientGlassBackdrop />
          <div
            className="studio-dot-grid pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-16 lg:pb-16 lg:pt-20">
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
              <motion.span
                role="status"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/75 px-4 py-1.5 font-mono text-mono-sm text-on-accent-tint shadow-xs backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>Available for Data Analyst roles &amp; freelance BI · {profile.location}</span>
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: STUDIO_EASE }}
                className="font-headline text-display-lg-mobile font-semibold text-on-surface text-balance md:text-display-lg"
              >
                Turning raw data into decisions teams actually trust.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: STUDIO_EASE }}
                className="max-w-2xl font-body text-body-lg text-on-surface-muted text-pretty"
              >
                I help teams transform scattered spreadsheets and raw databases into reliable,
                automated reporting and analytics—without the manual busywork.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: STUDIO_EASE }}
                className="flex flex-wrap items-center justify-center gap-4 pt-1"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/projects"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-[4px]"
                    />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "freelance" }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200/80 bg-white/75 px-6 py-3 font-label text-label-lg font-medium text-on-surface backdrop-blur-md transition-colors duration-150 hover:border-accent/40 hover:bg-white"
                  >
                    Start a project
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* 4-Column Monospace Metric Strip with Spotlight */}
            <FadeUp delay={0.12} className="mt-12">
              <SpotlightCard disableLift className="shadow-[0_4px_24px_-6px_rgba(9,9,11,0.06)]">
                <div className="grid grid-cols-2 divide-y divide-border-hairline lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                  <div className="flex flex-col gap-1 p-6 transition-colors duration-150 hover:bg-accent-tint/25">
                    <span className="font-mono text-mono-lg font-semibold text-on-surface tabular-nums">
                      <KpiCounter target={7} suffix="+ Years" />
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      BI &amp; Financial Analytics
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 transition-colors duration-150 hover:bg-accent-tint/25">
                    <span className="font-mono text-mono-lg font-semibold text-on-surface tabular-nums">
                      <KpiCounter target={projectCount} suffix="+ Projects" />
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      Production Dashboards Shipped
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 transition-colors duration-150 hover:bg-accent-tint/25">
                    <span className="font-mono text-mono-md font-semibold text-on-surface sm:text-mono-lg">
                      Power BI · SQL · Python
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      Core Engineering Stack
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 transition-colors duration-150 hover:bg-accent-tint/25">
                    <span className="font-mono text-mono-lg font-semibold text-accent tabular-nums">
                      Vienna CET
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      On-site DACH &amp; Remote EU
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </FadeUp>

            {/* Framed Power BI Dashboard Showcase with Scroll Parallax */}
            {heroProject && (
              <HeroShowcaseParallax className="mt-8">
                <SpotlightCard disableLift className="p-2 shadow-[0_14px_40px_-14px_rgba(9,9,11,0.12)]">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: heroProject.slug }}
                    className="group block overflow-hidden rounded-lg"
                  >
                    <div className="flex items-center justify-between gap-4 rounded-t-lg border-b border-border-hairline bg-white/90 px-4 py-2.5 backdrop-blur-sm">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-border-hairline"
                          aria-hidden="true"
                        />
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-border-hairline"
                          aria-hidden="true"
                        />
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-border-hairline"
                          aria-hidden="true"
                        />
                        <span className="ml-2 truncate font-mono text-mono-sm text-on-surface-muted">
                          powerbi.zainhaidar.me / {heroProject.slug}
                        </span>
                      </div>
                      <span className="shrink-0 rounded bg-accent-tint px-2 py-0.5 font-mono text-mono-sm text-on-accent-tint">
                        LIVE TELEMETRY
                      </span>
                    </div>
                    <div className="aspect-[16/9] overflow-hidden rounded-b-lg bg-surface">
                      <img
                        src={heroProject.image_url!}
                        alt={normalizePowerBi(heroProject.title)}
                        width="1200"
                        height="675"
                        loading="eager"
                        className="h-full w-full bg-surface object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </SpotlightCard>
              </HeroShowcaseParallax>
            )}
          </div>
        </section>

        {contentUnavailable && (
          <div className="mx-auto max-w-7xl px-6 pt-8">
            <p
              className="rounded-lg border border-border-hairline bg-surface-secondary px-4 py-3 font-body text-body-sm text-on-surface-muted"
              role="status"
            >
              Some portfolio content is temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* Selected Work (3-Column 16:10 Case Study Grid) */}
        <section id="selected-work" className="border-b border-border-hairline py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionDivider />
            <FadeUp className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">SELECTED WORK</span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Production case studies
                </h2>
              </div>
              <Link
                to="/projects"
                className="editorial-link group inline-flex items-center gap-1.5 font-label text-label-lg font-medium text-on-surface transition-colors hover:text-accent"
              >
                <span>View all {projects.length} projects</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[4px]"
                />
              </Link>
            </FadeUp>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
              {selected.map((p, idx) => (
                <FadeUp key={p.id} delay={idx * 0.06} className="h-full">
                  <ProjectCard project={p} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities (Led by Power BI Dashboards) */}
        <section
          id="capabilities"
          className="relative overflow-hidden border-b border-border-hairline bg-surface-secondary py-16 lg:py-20"
        >
          <AmbientGlassBackdrop />
          <div className="relative mx-auto max-w-7xl px-6">
            <SectionDivider />
            <FadeUp className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">CAPABILITIES</span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Analytical systems built for scale
                </h2>
              </div>
              <Link
                to="/services"
                className="editorial-link group inline-flex items-center gap-1.5 font-label text-label-lg font-medium text-on-surface transition-colors hover:text-accent"
              >
                <span>Explore all {services.length} services</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[4px]"
                />
              </Link>
            </FadeUp>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Flagship Power BI Card */}
              {flagshipService && (
                <FadeUp className="lg:col-span-6">
                  <SpotlightCard className="h-full border-2 border-accent/80 hover:border-accent">
                    <Link
                      to="/services/$slug"
                      params={{ slug: flagshipService.slug }}
                      className="group flex h-full flex-col justify-between gap-6 p-8"
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm text-on-accent-tint">
                            FLAGSHIP · 01
                          </span>
                          <BarChart3 size={22} className="text-accent" aria-hidden="true" />
                        </div>
                        <h3 className="font-headline text-headline-md font-semibold text-on-surface transition-colors duration-150 group-hover:text-accent">
                          {normalizePowerBi(flagshipService.title)}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-muted">
                          {normalizePowerBi(flagshipService.short_description)}
                        </p>
                      </div>
                      {!!flagshipService.technologies?.length && (
                        <div className="flex flex-wrap gap-2 border-t border-border-hairline pt-4">
                          {flagshipService.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-transparent bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm text-on-surface transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                            >
                              {normalizePowerBi(tech)}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  </SpotlightCard>
                </FadeUp>
              )}

              {/* 4 Supporting Capabilities */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
                {otherServices.slice(0, 4).map((s, idx) => (
                  <FadeUp key={s.id} delay={idx * 0.06} className="h-full">
                    <SpotlightCard className="h-full">
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="group flex h-full flex-col gap-2 p-6"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                            {String(idx + 2).padStart(2, "0")}
                          </span>
                          <span
                            className="font-mono text-mono-sm text-on-surface-muted transition-transform duration-200 group-hover:translate-x-[4px] group-hover:text-accent"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </div>
                        <h3 className="font-headline text-headline-sm font-medium text-on-surface transition-colors duration-150 group-hover:text-accent">
                          {normalizePowerBi(s.title)}
                        </h3>
                        <p className="line-clamp-3 font-body text-body-sm text-on-surface-muted">
                          {normalizePowerBi(s.short_description)}
                        </p>
                      </Link>
                    </SpotlightCard>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Process */}
        <section className="border-b border-border-hairline py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <SectionDivider />
            <FadeUp className="mb-10 flex flex-col gap-1">
              <span className="font-mono text-mono-sm uppercase text-accent">METHODOLOGY</span>
              <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                Five-step delivery architecture
              </h2>
            </FadeUp>
            <DataWorkflow />
          </div>
        </section>

        {/* Experience & Core Stack */}
        <section id="experience" className="relative overflow-hidden py-16 lg:py-20">
          <AmbientGlassBackdrop />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <FadeUp className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">EXPERIENCE</span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Track record across production systems
                </h2>
              </FadeUp>
              <FadeUp>
                <SpotlightCard disableLift>
                  <div className="divide-y divide-border-hairline">
                    {experiences.map((e, idx) => (
                      <div
                        key={e.id}
                        className="flex flex-col justify-between gap-2 p-6 transition-colors duration-150 hover:bg-accent-tint/20 sm:flex-row sm:items-center"
                      >
                        <div>
                          <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                            {normalizePowerBi(e.title)}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-muted">
                            {e.company}
                            {e.location ? ` · ${e.location}` : ""}
                          </p>
                        </div>
                        <span
                          className={`self-start rounded px-2.5 py-1 font-mono text-mono-sm tabular-nums sm:self-auto ${
                            idx === 0 || e.is_current
                              ? "bg-accent-tint text-on-accent-tint"
                              : "bg-surface-secondary text-on-surface"
                          }`}
                        >
                          {e.start_year} — {e.is_current ? "PRESENT" : e.end_year}
                        </span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </FadeUp>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <FadeUp className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase text-accent">CORE STACK</span>
                <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                  Daily toolkit
                </h2>
              </FadeUp>
              <FadeUp delay={0.08}>
                <SpotlightCard disableLift className="p-6">
                  <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {toolkitItems.map((item) => (
                        <div
                          key={item.name}
                          className="rounded-lg border border-border-hairline bg-white/80 p-4 transition-all duration-150 hover:scale-[1.02] hover:border-accent/40"
                        >
                          <span className="block font-mono text-mono-md font-medium text-on-surface">
                            {item.name}
                          </span>
                          <span className="font-body text-body-sm text-on-surface-muted">
                            {item.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-4">
                      <Link
                        to="/about"
                        className="editorial-link group font-label text-label-md font-medium text-on-surface hover:text-accent"
                      >
                        <span>Full experience &amp; stack</span>
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-[4px]"
                        />
                      </Link>
                      <a
                        href={profile.resume}
                        download
                        className="font-mono text-mono-sm text-accent hover:underline"
                      >
                        Download CV
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </FadeUp>
            </div>
          </div>
        </section>

        <FinalCTA eyebrow="NEXT STEP" />
      </main>
      <Footer />
    </>
  );
}
