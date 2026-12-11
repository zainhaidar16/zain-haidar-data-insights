import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import {
  AmbientGlassBackdrop,
  FadeUp,
  normalizePowerBi,
  STUDIO_EASE,
} from "@/components/portfolio/EditorialMotion";
import { getProjectsPageData } from "@/lib/public-data.functions";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  loader: () => getProjectsPageData(),
  head: () =>
    pageHead(
      "Projects",
      "Explore Power BI reports, SQL analysis, Python workflows, and machine learning studies.",
      "/projects",
    ),
  component: Projects,
});

function Projects() {
  const { projects, unavailable } = Route.useLoaderData();
  const profile = useSiteContent();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const visible = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      [p.title, p.short_description, ...p.technologies]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Crisp Header */}
        <section className="relative overflow-hidden border-b border-border-hairline py-12 lg:py-16">
          <AmbientGlassBackdrop />
          <div className="relative mx-auto max-w-7xl px-6">
            <FadeUp className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-mono-sm uppercase text-accent">
                ARCHIVE · {projects.length} CASE STUDIES
              </span>
              <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface md:text-display-lg">
                Selected Projects
              </h1>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                Production Power BI semantic models, SQL warehouse architectures, and automated
                Python analytics pipelines.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Sticky Frosted-Glass Filter Bar */}
        <section className="sticky top-16 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((c) => {
                const active = filter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-pressed={active}
                    onClick={() => setFilter(c)}
                    className={`relative rounded-full px-4 py-1.5 font-label text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "text-on-primary"
                        : "bg-surface-secondary text-on-surface-muted hover:text-on-surface"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-active-filter"
                        transition={{ type: "spring", stiffness: 440, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {c === "All" ? `All (${projects.length})` : normalizePowerBi(c)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <label className="relative flex flex-1 items-center sm:w-64">
                <span className="sr-only">Search projects</span>
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 text-on-surface-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search projects..."
                  className="w-full rounded-lg border border-border-hairline bg-surface py-1.5 pl-9 pr-3 font-body text-body-sm text-on-surface placeholder:text-on-surface-muted transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center rounded-lg border border-border-hairline bg-surface px-3.5 py-1.5 font-mono text-mono-sm text-on-surface transition-colors hover:bg-surface-secondary"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>

        {/* 3-Column Project Grid */}
        <section className="mx-auto max-w-7xl px-6 py-12">
          <p className="mb-6 font-mono text-mono-sm text-on-surface-muted" role="status">
            Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          </p>

          {visible.length > 0 ? (
            <motion.div
              layout
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((p) => (
                <ProjectCard key={p.id} project={p} enableLayout />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-border-hairline bg-surface p-10 text-center">
              <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                {unavailable
                  ? "Projects are temporarily unavailable"
                  : "No matching projects found"}
              </h2>
              <p className="mt-2 font-body text-body-md text-on-surface-muted">
                {unavailable
                  ? "Please try again, or explore the source repositories on GitHub."
                  : "Clear your search or switch back to All to browse the full portfolio."}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {!unavailable && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("All");
                      setQuery("");
                    }}
                    className="rounded-lg bg-primary px-4 py-2 font-label text-label-md font-medium text-on-primary transition-opacity hover:opacity-90"
                  >
                    Reset filters
                  </button>
                )}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-border-hairline bg-surface px-4 py-2 font-label text-label-md font-medium text-on-surface transition-colors hover:bg-surface-secondary"
                >
                  Visit GitHub ↗
                </a>
              </div>
            </div>
          )}
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
