import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { EDITORIAL_EASE, FadeUp, normalizePowerBi } from "@/components/portfolio/EditorialMotion";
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
        {/* Editorial Page Header */}
        <section className="mx-auto max-w-[1200px] px-6 pb-10 pt-14 lg:px-8 lg:pt-16">
          <FadeUp className="flex max-w-3xl flex-col gap-3">
            <span className="font-mono text-mono-md uppercase tracking-wider text-accent">
              Project portfolio
            </span>
            <h1 className="font-display text-display-lg-mobile font-medium text-on-surface text-balance md:text-display-lg">
              The work behind the <em className="italic text-accent">skills.</em>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Explore the question, approach, findings, and limitations of each study. Open the
              reports and code to see how the work comes together.
            </p>
          </FadeUp>
        </section>

        {/* Sticky Filter & Search Bar (clears sticky h-16 navbar) */}
        <section className="sticky top-16 z-40 border-y border-outline bg-surface/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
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
                    className={`relative rounded-full px-4 py-1.5 font-mono text-mono-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "text-on-primary"
                        : "border border-outline bg-surface-container-low text-on-surface-variant hover:border-accent hover:text-on-surface"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-active-filter"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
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

            <div className="flex items-center gap-4">
              <label className="relative flex flex-1 items-center sm:w-80">
                <span className="sr-only">Search the portfolio</span>
                <Search
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 text-on-surface-variant"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search projects, Power BI, SQL, Python..."
                  className="w-full rounded border border-outline bg-surface-container-low py-2 pl-9 pr-4 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </label>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-mono text-mono-md text-on-surface-variant transition-colors duration-200 hover:text-accent"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>

        {/* Project Grid */}
        <section className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
          <p className="mb-6 font-mono text-mono-sm text-on-surface-variant" role="status">
            Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          </p>

          {visible.length > 0 ? (
            <motion.div
              layout
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((p) => (
                <ProjectCard key={p.id} project={p} enableLayout />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-outline bg-surface-container-low p-10 text-center">
              <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                {unavailable
                  ? "Projects are temporarily unavailable"
                  : "No matching projects found"}
              </h2>
              <p className="mt-2 font-body text-body-md text-on-surface-variant">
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
                    className="rounded bg-primary px-4 py-2 font-label text-label-md font-semibold text-on-primary transition-colors hover:bg-accent"
                  >
                    Reset filters
                  </button>
                )}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-outline bg-surface px-4 py-2 font-label text-label-md font-medium text-on-surface transition-colors hover:border-accent hover:text-accent"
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
