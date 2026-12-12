import { coverFor } from "@/components/portfolio/covers";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Project } from "@/lib/api";
import { DS_CASE_GRID, DS_CONTAINER, DS_SECTION, formatCardMetricBadge } from "@/lib/design-system";
import { STUDIO_EASE, SpotlightCard, normalizePowerBi } from "./EditorialMotion";

export function ProjectCard({
  project,
  compact = false,
  enableLayout = false,
  headingLevel = "h3",
  priority = false,
}: {
  project: Project;
  compact?: boolean;
  enableLayout?: boolean;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}) {
  const category = normalizePowerBi(project.category || project.study_type || "Case Study");
  const summary = normalizePowerBi(
    project.outcome?.[0] || project.short_description || project.project_goal || project.problem,
  );
  const title = normalizePowerBi(project.title);
  const isPowerBi =
    /power\s*bi/i.test(category) || project.technologies?.some((t) => /power\s*bi/i.test(t));
  const metricBadge = formatCardMetricBadge(project.metrics?.[0]);
  const visibleTechs = (project.technologies ?? []).slice(0, 3).map((t) => normalizePowerBi(t));
  const HeadingTag = headingLevel;

  const cardBody = (
    <SpotlightCard className="h-full focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={title}
        className="group flex h-full min-w-0 flex-col rounded-xl focus-visible:outline-none"
      >
        {/* 16:9 contain on neutral surface: preserves full dashboard edges with no hover crop */}
        <div className="project-frame aspect-[16/9] w-full border-b border-border-hairline bg-surface-secondary p-2">
          {coverFor(project.slug) ? (
            <img
              src={coverFor(project.slug)}
              alt=""
              className="editorial-cover"
              loading={priority ? "eager" : "lazy"}
            />
          ) : project.image_url ? (
            <img
              src={project.image_url}
              srcSet={project.image_srcset}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw"
              alt=""
              aria-hidden="true"
              width="640"
              height="360"
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
              className="h-full w-full rounded bg-surface object-contain"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center rounded bg-surface-secondary font-mono text-mono-sm font-medium text-on-surface-muted"
            >
              {category}
            </div>
          )}
        </div>

        <div
          className={`flex min-w-0 flex-1 flex-col justify-between gap-4 ${compact ? "p-4 md:p-5" : "p-5 md:p-6"}`}
        >
          <div className="flex min-w-0 flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded px-2 py-0.5 font-mono text-mono-sm font-medium uppercase ${
                  isPowerBi
                    ? "bg-accent-tint text-on-accent-tint"
                    : "bg-surface-secondary text-on-draft-container"
                }`}
              >
                {category}
              </span>
              {metricBadge && (
                <span className="font-mono text-mono-sm font-medium text-on-surface-muted tabular-nums">
                  {metricBadge}
                </span>
              )}
            </div>

            <HeadingTag className="font-headline text-headline-sm font-semibold text-on-surface transition-colors duration-150 group-hover:text-accent">
              {title}
            </HeadingTag>

            {summary && (
              <p
                className={`font-body text-body-sm text-on-surface-muted text-pretty ${
                  compact ? "line-clamp-2" : "line-clamp-3"
                }`}
              >
                {summary}
              </p>
            )}
          </div>

          <div className="flex items-end justify-between gap-3 border-t border-border-hairline pt-3">
            <div className="flex min-w-0 flex-wrap gap-x-2 gap-y-1.5">
              {visibleTechs.length > 0 ? (
                visibleTechs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-surface-secondary px-2 py-0.5 font-mono text-mono-sm font-medium text-on-surface-muted"
                  >
                    {tech}
                  </span>
                ))
              ) : (
                <span className="font-mono text-mono-sm font-medium text-on-surface-muted">
                  Read case study
                </span>
              )}
            </div>
            <span
              className="shrink-0 font-mono text-mono-sm font-medium text-on-surface-muted transition-transform duration-200 ease-out group-hover:translate-x-[4px] group-hover:text-accent"
              aria-hidden="true"
            >
              →
            </span>
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );

  if (!enableLayout) {
    return <article className="h-full min-w-0">{cardBody}</article>;
  }

  return (
    <motion.article
      layout
      transition={{ duration: 0.3, ease: STUDIO_EASE }}
      className="h-full min-w-0"
    >
      {cardBody}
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
    <section className={`${DS_CONTAINER} ${DS_SECTION}`} id="selected-work">
      {projects.length ? (
        <div className={DS_CASE_GRID}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border-hairline bg-white/75 p-8 backdrop-blur-md">
          <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
            {unavailable ? "Projects are temporarily unavailable" : "More work will be added here"}
          </h3>
        </div>
      )}
    </section>
  );
}
