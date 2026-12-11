import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Project } from "@/lib/api";
import { STUDIO_EASE, SpotlightCard, normalizePowerBi } from "./EditorialMotion";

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
  const isPowerBi =
    /power\s*bi/i.test(category) || project.technologies?.some((t) => /power\s*bi/i.test(t));

  return (
    <motion.article
      layout={enableLayout}
      transition={{ duration: 0.3, ease: STUDIO_EASE }}
      className="h-full"
    >
      <SpotlightCard className="h-full">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="group flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-surface-secondary">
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
              <div className="flex h-full w-full items-center justify-center bg-surface-secondary font-mono text-mono-sm text-on-surface-muted">
                {category}
              </div>
            )}
          </div>

          <div className={`flex flex-1 flex-col justify-between gap-4 ${compact ? "p-5" : "p-6"}`}>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-mono-sm uppercase ${
                    isPowerBi
                      ? "bg-accent-tint text-on-accent-tint"
                      : "bg-surface-secondary text-on-draft-container"
                  }`}
                >
                  {category}
                </span>
                {project.metrics?.[0]?.value && (
                  <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                    {project.metrics[0].value}
                  </span>
                )}
              </div>

              <h3 className="font-headline text-headline-sm font-medium text-on-surface transition-colors duration-150 group-hover:text-accent">
                {title}
              </h3>

              {summary && (
                <p
                  className={`font-body text-body-sm text-on-surface-muted text-pretty ${
                    compact ? "line-clamp-1" : "line-clamp-2"
                  }`}
                >
                  {summary}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-border-hairline pt-3">
              <span className="truncate font-mono text-mono-sm text-on-surface-muted">
                {project.technologies
                  ?.slice(0, 3)
                  .map((t) => normalizePowerBi(t))
                  .join(" · ") || "Read case study"}
              </span>
              <span
                className="shrink-0 font-mono text-mono-sm text-on-surface-muted transition-transform duration-200 ease-out group-hover:translate-x-[4px] group-hover:text-accent"
                aria-hidden="true"
              >
                →
              </span>
            </div>
          </div>
        </Link>
      </SpotlightCard>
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
    <section className="mx-auto max-w-7xl px-6 py-16" id="selected-work">
      {projects.length ? (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border-hairline bg-white/75 p-8 backdrop-blur-md">
          <h3 className="font-headline text-headline-sm font-medium text-on-surface">
            {unavailable ? "Projects are temporarily unavailable" : "More work will be added here"}
          </h3>
        </div>
      )}
    </section>
  );
}
