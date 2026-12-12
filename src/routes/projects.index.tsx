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
import { DS_CASE_GRID, DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import {
  ARCHIVE_FILTERS,
  filterArchiveProjects,
  type ArchiveFilter,
} from "@/lib/project-discovery";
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
  const [filter, setFilter] = useState<ArchiveFilter>("Curated");
  const [query, setQuery] = useState("");

  const visible = filterArchiveProjects(projects, filter, query);
  const hasActiveSearch = query.trim().length > 0;
  const countsByFilter: Record<ArchiveFilter, number> = {
    Curated: filterArchiveProjects(projects, "Curated", "").length,
    "Power BI": filterArchiveProjects(projects, "Power BI", "").length,
    "SQL & Python": filterArchiveProjects(projects, "SQL & Python", "").length,
    All: projects.length,
  };

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Crisp Header */}
        <section
          className={`relative overflow-hidden border-b border-border-hairline ${DS_SECTION}`}
        >
          <AmbientGlassBackdrop />
          <div className={`${DS_CONTAINER} relative`}>
            <FadeUp className="flex max-w-2xl flex-col gap-3">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                {unavailable
                  ? "ARCHIVE · TEMPORARILY UNAVAILABLE"
                  : `ARCHIVE · ${projects.length} ${projects.length === 1 ? "CASE STUDY" : "CASE STUDIES"}`}
              </span>
              <h1 className="font-headline text-display-lg font-semibold text-on-surface">
                Selected Projects
              </h1>
              <p className="max-w-[65ch] font-body text-body-lg text-on-surface-muted text-pretty">
                Curated BI, SQL, and Python case studies lead by default. Switch to All to browse
                the complete archive, or search by tool, domain, or metric (for example DAX, SLA, or
                restaurant).
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Sticky Frosted-Glass Filter Bar */}
        <section className="sticky top-16 z-40 border-b border-border-hairline bg-white/90 backdrop-blur-md">
          <div
            className={`${DS_CONTAINER} flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between`}
          >
            <div
              role="group"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-2"
            >
              {ARCHIVE_FILTERS.map((c) => {
                const active = filter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c)}
                    className={`relative inline-flex min-h-[44px] items-center rounded-full border px-4 font-label text-label-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                      active
                        ? "border-primary text-on-primary"
                        : "border-border-hairline bg-surface-secondary text-on-surface-muted hover:text-on-surface"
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
                      {c} ({countsByFilter[c]})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <label className="relative flex min-w-0 flex-1 items-center sm:w-72">
                <span className="sr-only">Search projects by tool, domain, or metric</span>
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 text-on-surface-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search DAX, SLA, restaurant..."
                  className="min-h-[48px] w-full rounded-lg border border-input-border bg-surface py-2 pl-9 pr-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted placeholder:opacity-100 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </label>
              {(hasActiveSearch || filter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("All");
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-input-border bg-surface px-4 font-label text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-secondary"
                >
                  {hasActiveSearch ? "Reset filters" : "View all"}
                </button>
              )}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-border-hairline bg-surface px-4 font-mono text-mono-sm font-medium text-on-surface transition-colors hover:bg-surface-secondary"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>

        {/* Unified 1 / 2 / 3 Column Project Grid */}
        <section className={`${DS_CONTAINER} ${DS_SECTION}`}>
          <p
            className="mb-6 font-mono text-mono-sm font-medium text-on-surface-muted"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {unavailable
              ? "Projects are temporarily unavailable."
              : `Showing ${visible.length} of ${projects.length} ${projects.length === 1 ? "project" : "projects"}${hasActiveSearch ? ` for “${query.trim()}”` : ""}`}
          </p>

          {visible.length > 0 ? (
            <motion.div
              layout
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className={DS_CASE_GRID}
            >
              {visible.map((p) => (
                <ProjectCard key={p.id} project={p} headingLevel="h2" enableLayout />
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
                  : "Clear your search or switch to All to browse the full portfolio archive."}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {!unavailable && (
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("All");
                      setQuery("");
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-on-primary transition-opacity hover:opacity-90"
                  >
                    Reset filters
                  </button>
                )}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border-hairline bg-surface px-5 py-2.5 font-label text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-secondary"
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
