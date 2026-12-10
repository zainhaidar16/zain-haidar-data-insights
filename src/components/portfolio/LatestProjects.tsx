import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Project } from "@/lib/api";
import { EDITORIAL_EASE, normalizePowerBi } from "./EditorialMotion";

export function ProjectCard({
  project,
  compact = false,
  enableLayout = false,
}: {
  project: Project;
  compact?: boolean;
  enableLayout?: boolean;
}) {
  const category = normalizePowerBi(project.category || project.study_type || "Case Study");
  const summary = normalizePowerBi(
    project.outcome?.[0] || project.short_description || project.project_goal || project.problem,
  );
  const title = normalizePowerBi(project.title);

  return (
    <motion.article
      layout={enableLayout}
      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline bg-surface-container-low transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-outline bg-surface-container">
          {project.image_url ? (
            <img
              src={project.image_url}
              srcSet={project.image_srcset}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
              alt={title}
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-surface-container font-mono text-mono-sm text-on-surface-variant">
              {category}
            </div>
          )}
        </div>

        <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-5" : "p-6"}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-accent">
              {category}
            </span>
            <span
              className="font-mono text-mono-md text-on-surface-variant transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent"
              aria-hidden="true"
            >
              ↗
            </span>
          </div>

          <h3
            className={`font-title font-semibold text-on-surface ${
              compact ? "text-title-md" : "text-title-lg"
            }`}
          >
            {title}
          </h3>

          {summary && (
            <p
              className={`font-body text-on-surface-variant text-pretty ${
                compact ? "line-clamp-1 text-body-sm" : "line-clamp-2 text-body-md"
              }`}
            >
              {summary}
            </p>
          )}

          {!!project.technologies?.length && (
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.technologies.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-surface-container px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant"
                >
                  {normalizePowerBi(tool)}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export function LatestProjects({
  projects,
  unavailable = false,
}: {
  projects: Project[];
  unavailable?: boolean;
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20" id="selected-work">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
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
      </div>

      {projects.length ? (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-outline bg-surface-container-low p-8">
          <h3 className="font-title text-title-lg font-semibold text-on-surface">
            {unavailable ? "Projects are temporarily unavailable" : "More work will be added here"}
          </h3>
          <p className="mt-2 font-body text-body-md text-on-surface-variant">
            Explore the repositories on GitHub or get in touch to discuss my work.
          </p>
        </div>
      )}
    </section>
  );
}
