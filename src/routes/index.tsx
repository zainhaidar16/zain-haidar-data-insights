import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { DataWorkflow } from "@/components/portfolio/DataWorkflow";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { orderServicesPowerBiFirst } from "@/components/portfolio/ServicesMarketplace";
import {
  EDITORIAL_EASE,
  FadeUp,
  HeroAmbientLayer,
  KpiCounter,
  normalizePowerBi,
  SectionDivider,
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
  const projectCount = Math.max(projects.length, 21);

  const coreStackNames = skills.length
    ? Array.from(new Set(skills.map((s) => normalizePowerBi(s.name)))).slice(0, 7)
    : ["Power BI", "DAX", "Power Query", "SQL", "Python", "Azure", "Databricks"];

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Hero Section: 2-Column Editorial Split */}
        <section className="relative overflow-hidden border-b border-outline" aria-labelledby="hero-title">
          <HeroAmbientLayer />

          <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
            {/* Left Column */}
            <div className="flex flex-col items-start gap-6 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="inline-flex items-center gap-2.5 rounded-full border border-outline bg-surface-container-low px-3.5 py-1.5"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  {profile.location} • Open to roles &amp; freelance
                </span>
              </motion.div>

              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-display text-display-lg-mobile font-medium text-on-surface text-balance md:text-display-lg"
              >
                Turning complex data into <em className="italic text-accent">clear decisions.</em>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.12, ease: EDITORIAL_EASE }}
                className="max-w-xl font-body text-body-lg text-on-surface-variant text-pretty"
              >
                {normalizePowerBi(profile.intro) ||
                  "Data analysis, business intelligence, and reporting systems built for clarity."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.18, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 font-label text-label-lg font-semibold text-on-primary transition-colors duration-200 ease-out hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Explore My Work
                  </Link>
                </motion.div>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "freelance" }}
                    className="inline-flex items-center justify-center gap-2 rounded border border-outline bg-surface-container-low px-5 py-3 font-label text-label-lg font-semibold text-on-surface transition-colors duration-200 ease-out hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Start a project
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Light-Toned Editorial Bento Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EDITORIAL_EASE }}
              className="lg:col-span-5"
            >
              <div className="flex flex-col gap-5 rounded-xl border border-outline bg-surface-container-low p-5">
                <div className="grid grid-cols-12 items-stretch gap-4">
                  <div className="col-span-6 aspect-[3/4] overflow-hidden rounded-lg border border-outline bg-surface-container">
                    <img
                      src={profile.portrait}
                      alt={`${profile.name}, Data Analyst & Power BI Specialist`}
                      width="480"
                      height="640"
                      loading="eager"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="col-span-6 flex flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1 rounded-lg border border-outline bg-surface p-3.5">
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        DELIVERED
                      </span>
                      <KpiCounter
                        target={projectCount}
                        suffix="+"
                        className="font-mono text-headline-md font-medium text-on-surface"
                      />
                      <span className="font-body text-body-sm text-on-surface-variant">
                        BI &amp; Analytics Projects
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border border-outline bg-surface p-3.5">
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        EXPERIENCE
                      </span>
                      <KpiCounter
                        target={7}
                        suffix="+"
                        className="font-mono text-headline-md font-medium text-on-surface"
                      />
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Years in Data &amp; Eng
                      </span>
                    </div>
                  </div>
                </div>

                {/* Minimalist KPI Trendline Widget */}
                <div className="flex flex-col gap-3 rounded-lg border border-outline bg-surface p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-variant">
                      Decision Clarity Index
                    </span>
                    <span className="rounded-full bg-accent-tint px-2 py-0.5 font-mono text-mono-sm text-on-accent-tint tabular-nums">
                      +18.4% YoY
                    </span>
                  </div>
                  <svg
                    className="h-14 w-full"
                    viewBox="0 0 320 56"
                    fill="none"
                    aria-label="KPI trendline chart"
                  >
                    <path
                      d="M4 46 L52 40 L98 42 L145 28 L192 31 L240 16 L286 14 L316 6 L316 54 L4 54 Z"
                      fill="#FEF3C7"
                      fillOpacity="0.55"
                    />
                    <motion.path
                      d="M4 46 L52 40 L98 42 L145 28 L192 31 L240 16 L286 14 L316 6"
                      stroke="#B45309"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.0, delay: 0.35, ease: EDITORIAL_EASE }}
                    />
                  </svg>
                  <div className="flex flex-wrap items-center gap-2 border-t border-outline pt-2.5">
                    {["Power BI", "SQL", "Python"].map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-outline bg-surface-container-low px-2.5 py-1 font-mono text-mono-sm text-on-surface"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {contentUnavailable && (
          <div className="mx-auto max-w-[1200px] px-6 pt-8 lg:px-8">
            <p
              className="rounded-lg border border-outline bg-surface-container px-4 py-3 font-body text-body-sm text-on-surface-variant"
              role="status"
            >
              Some portfolio content is temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* Section 01 / Selected Work */}
        <section id="selected-work" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
          <SectionDivider />
          <FadeUp className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                01 / Selected work
              </span>
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface text-balance md:text-headline-lg">
                From raw data to <em className="italic">something useful.</em>
              </h2>
            </div>
            <Link
              to="/projects"
              className="editorial-link shrink-0 font-label text-label-lg font-semibold text-on-surface transition-colors duration-200 hover:text-accent"
            >
              <span>View all {projects.length} projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </FadeUp>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {selected.map((p, idx) => (
              <FadeUp key={p.id} delay={idx * 0.06} className="h-full">
                <ProjectCard project={p} />
              </FadeUp>
            ))}
          </div>
        </section>

        {/* Section 02 / Capabilities */}
        <section id="capabilities" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
          <SectionDivider />
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <FadeUp className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-5">
              <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
                02 / Capabilities
              </span>
              <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface text-balance md:text-headline-lg">
                A question. <em className="italic">A way forward.</em>
              </h2>
              <p className="max-w-md font-body text-body-md text-on-surface-variant text-pretty">
                Structured reporting and clean data foundations tailored for teams that need
                reliable answers without manual spreadsheet gymnastics.
              </p>
              <Link
                to="/services"
                className="editorial-link mt-1 w-fit font-label text-label-lg font-semibold text-on-surface transition-colors duration-200 hover:text-accent"
              >
                <span>All services</span>
                <span aria-hidden="true">→</span>
              </Link>
            </FadeUp>

            <div className="flex flex-col gap-4 lg:col-span-7">
              {orderedServices.slice(0, 5).map((s, idx) => (
                <FadeUp key={s.id} delay={idx * 0.05}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-outline bg-surface-container-low p-6 transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-mono-md text-accent tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-title text-title-lg font-semibold text-on-surface">
                          {normalizePowerBi(s.title)}
                        </h3>
                      </div>
                      <p className="pl-8 font-body text-body-md text-on-surface-variant">
                        {normalizePowerBi(s.short_description)}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-mono text-mono-md text-on-surface-variant transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </Link>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03 / Working Approach */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
          <SectionDivider />
          <FadeUp className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
              03 / Working approach
            </span>
            <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
              Five steps from question to <em className="italic">steady cadence.</em>
            </h2>
          </FadeUp>
          <DataWorkflow />
        </section>

        {/* Section 04 / Experience & Expertise */}
        <section id="experience" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
          <SectionDivider />
          <FadeUp className="mb-10 flex flex-col gap-2">
            <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
              04 / Experience &amp; expertise
            </span>
            <h2 className="font-headline text-headline-lg-mobile font-medium text-on-surface md:text-headline-lg">
              Grounded in <em className="italic">production systems.</em>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <FadeUp className="divide-y divide-outline rounded-xl border border-outline bg-surface-container-low lg:col-span-7">
              {experiences.map((e, idx) => (
                <div
                  key={e.id}
                  className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-title text-title-md font-semibold text-on-surface">
                      {normalizePowerBi(e.title)}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {e.company}
                      {e.location ? ` · ${e.location}` : ""}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-mono-md tabular-nums ${
                      idx === 0 || e.is_current ? "text-accent" : "text-on-surface-variant"
                    }`}
                  >
                    {e.start_year}–{e.is_current ? "Present" : e.end_year}
                  </span>
                </div>
              ))}
            </FadeUp>

            <FadeUp
              delay={0.08}
              className="flex flex-col gap-5 rounded-xl border border-outline bg-surface-container-low p-6 lg:col-span-5"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm uppercase tracking-wider text-accent">
                  Core Toolkit
                </span>
                <h3 className="font-title text-title-lg font-semibold text-on-surface">
                  Daily Analytical Stack
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {coreStackNames.map((name) => {
                  const isPowerBi = /power\s*bi/i.test(name);
                  return (
                    <span
                      key={name}
                      className={
                        isPowerBi
                          ? "rounded-full bg-accent-tint px-3 py-1.5 font-mono text-mono-sm text-on-accent-tint"
                          : "rounded-full border border-outline bg-surface-container px-3 py-1.5 font-mono text-mono-sm text-on-surface"
                      }
                    >
                      {name}
                    </span>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/about"
                  className="editorial-link font-label text-label-lg font-semibold text-on-surface transition-colors duration-200 hover:text-accent"
                >
                  <span>About &amp; experience</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={profile.resume}
                  download
                  className="editorial-link font-mono text-mono-md text-on-surface-variant transition-colors duration-200 hover:text-accent"
                >
                  Download CV
                </a>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Section 05 / Contact Banner */}
        <FinalCTA eyebrow="05 / NEXT STEP" showDivider />
      </main>
      <Footer />
    </>
  );
}
