import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { ReportGallery } from "@/components/portfolio/ReportGallery";
import {
  FadeUp,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
} from "@/components/portfolio/EditorialMotion";
import { getProjectDetailData, getProjectsPageData } from "@/lib/public-data.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const data = await getProjectDetailData({ data: { slug: params.slug } });
    if (!data.project) throw notFound();
    return data;
  },
  head: ({ loaderData }) =>
    loaderData?.project
      ? pageHead(
          loaderData.project.title,
          loaderData.project.short_description,
          "/projects/" + loaderData.project.slug,
          loaderData.project.image_url,
        )
      : {},
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project: p } = Route.useLoaderData();
  const { data: allProjectsData } = useQuery({
    queryKey: ["public-projects-related"],
    queryFn: () => getProjectsPageData(),
    staleTime: 5 * 60 * 1000,
  });

  if (!p) return null;

  const images = p.gallery?.length
    ? p.gallery
    : p.image_url
      ? [{ image_url: p.image_url, alt_text: p.title, caption: "Report preview" }]
      : [];

  const primaryImage = images[0];
  const relatedProjects = (allProjectsData?.projects ?? [])
    .filter((item) => item.slug !== p.slug)
    .slice(0, 3);

  const categoryLabel = normalizePowerBi(p.category || p.study_type || "Case Study");

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Top Monospace Breadcrumb Bar */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-4 pt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-muted transition-colors duration-150 hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>All projects</span>
          </Link>
          <span className="font-mono text-mono-sm text-on-surface-muted">
            Projects / {categoryLabel}
          </span>
        </div>

        {/* Hero Header */}
        <section className="mx-auto max-w-7xl px-6 pb-10 pt-4">
          <FadeUp className="flex max-w-3xl flex-col items-start gap-5">
            <span className="rounded bg-accent-tint px-2.5 py-1 font-mono text-mono-sm uppercase text-on-accent-tint">
              {categoryLabel}
            </span>

            <h1 className="font-headline text-display-lg-mobile font-semibold text-on-surface text-balance md:text-display-lg">
              {normalizePowerBi(p.title)}
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              {normalizePowerBi(p.hero_description || p.short_description)}
            </p>

            {(p.live_url || p.github_url) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {p.live_url && (
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={p.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-label text-label-lg font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    Open interactive report ↗
                  </motion.a>
                )}
                {p.github_url && (
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={p.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-hairline bg-surface px-5 py-2.5 font-label text-label-lg font-medium text-on-surface transition-colors duration-150 hover:bg-surface-secondary"
                  >
                    View source code ↗
                  </motion.a>
                )}
              </div>
            )}
          </FadeUp>

          {/* 4-Column Monospace Metadata Strip */}
          <FadeUp
            delay={0.08}
            className="mt-10 grid grid-cols-2 divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface lg:grid-cols-4 lg:divide-x lg:divide-y-0"
          >
            <div className="flex flex-col gap-1 p-5">
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">Role</span>
              <span className="font-mono text-mono-md text-on-surface">
                {p.study_type || "Data Analyst & BI Developer"}
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                Domain / Dataset
              </span>
              <span className="font-mono text-mono-md text-on-surface">
                {normalizePowerBi(p.data_sources?.[0] || p.category || "Analytics Study")}
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                Core Stack
              </span>
              <span className="font-mono text-mono-md text-on-surface">
                {p.technologies
                  .slice(0, 3)
                  .map((t) => normalizePowerBi(t))
                  .join(", ") || "Power BI, SQL"}
              </span>
            </div>
            <div className="flex flex-col gap-1 p-5">
              <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                Scope / Type
              </span>
              <span className="font-mono text-mono-md text-on-surface">
                {p.period_note || p.study_type || "Case Study"}
              </span>
            </div>
          </FadeUp>
        </section>

        {/* Full-Width 16:10 Primary Visual Showcase */}
        {primaryImage && (
          <section id="showcase" className="mx-auto max-w-7xl px-6 pb-14">
            <FadeUp>
              <div className="group aspect-[16/10] overflow-hidden rounded-xl border border-border-hairline bg-surface-secondary p-2 transition-colors duration-200 hover:border-accent">
                <img
                  src={primaryImage.image_url}
                  alt={primaryImage.alt_text || p.title}
                  width="1200"
                  height="750"
                  loading="eager"
                  className="h-full w-full rounded-lg bg-surface object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </FadeUp>
          </section>
        )}

        {/* 8/4 Split Body */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Main Narrative Column (8 cols) */}
            <div className="flex flex-col gap-12 lg:col-span-8">
              {/* 01 / The Business Question */}
              <article id="question" className="flex scroll-mt-24 flex-col gap-4">
                <SectionDivider className="mb-2" />
                <span className="font-mono text-mono-sm uppercase text-accent">
                  01 / THE BUSINESS QUESTION
                </span>
                <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                  Framing the decision behind the data
                </h2>
                <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                  {normalizePowerBi(p.project_goal || p.problem || p.short_description)}
                </p>
                {p.description && (
                  <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                    {normalizePowerBi(p.description)}
                  </p>
                )}
                {p.contribution && (
                  <div className="mt-2 max-w-[65ch] rounded-lg border border-border-hairline bg-surface-secondary p-5">
                    <span className="font-mono text-mono-sm uppercase text-accent">
                      My Contribution
                    </span>
                    <p className="mt-1.5 font-body text-body-md text-on-surface">
                      {normalizePowerBi(p.contribution)}
                    </p>
                  </div>
                )}
              </article>

              {/* 02 / Data Preparation & Approach */}
              {(!!p.approach?.length || !!p.challenges?.length || !!p.solution_steps?.length) && (
                <article id="approach" className="flex scroll-mt-24 flex-col gap-4">
                  <SectionDivider className="mb-2" />
                  <span className="font-mono text-mono-sm uppercase text-accent">
                    02 / DATA PREPARATION &amp; APPROACH
                  </span>
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Modeling, transformation, and analytical workflow
                  </h2>
                  {!!p.approach?.length && (
                    <ol className="m-0 flex max-w-[65ch] list-none flex-col gap-3 p-0 pt-1 font-body text-body-md text-on-surface-muted">
                      {p.approach.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-mono-sm text-accent tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{normalizePowerBi(step)}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {!!p.challenges?.length && (
                    <div className="mt-2 flex max-w-[65ch] flex-col gap-2.5">
                      <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                        Key Challenges Addressed
                      </h3>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 font-body text-body-md text-on-surface-muted">
                        {p.challenges.map((c, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono text-accent" aria-hidden="true">
                              —
                            </span>
                            <span>{normalizePowerBi(c)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!p.solution_steps?.length && (
                    <details className="mt-2 max-w-[65ch] rounded-xl border border-border-hairline bg-surface p-5">
                      <summary className="cursor-pointer font-headline text-headline-sm font-medium text-on-surface">
                        Implementation details
                      </summary>
                      <div className="mt-4 flex flex-col gap-4 border-t border-border-hairline pt-4">
                        {p.solution_steps.map((s, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            <h4 className="font-headline text-headline-sm font-medium text-on-surface">
                              {normalizePowerBi(s.title)}
                            </h4>
                            <p className="font-body text-body-sm text-on-surface-muted">
                              {normalizePowerBi(s.description)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </article>
              )}

              {/* 03 / Key Findings & Output */}
              {(!!p.outcome?.length || !!p.findings?.length || !!p.metrics?.length) && (
                <article id="results" className="flex scroll-mt-24 flex-col gap-5">
                  <SectionDivider className="mb-2" />
                  <span className="font-mono text-mono-sm uppercase text-accent">
                    03 / KEY FINDINGS &amp; OUTPUT
                  </span>
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Results &amp; observations
                  </h2>

                  {!!p.metrics?.length && (
                    <div className="grid max-w-[65ch] grid-cols-1 gap-4 sm:grid-cols-3">
                      {p.metrics.slice(0, 3).map((m, idx) => (
                        <div
                          key={m.label + idx}
                          className="flex flex-col gap-1 rounded-xl border border-border-hairline bg-surface p-4"
                        >
                          <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                            {m.label}
                          </span>
                          <span
                            className={`font-mono text-mono-lg font-semibold tabular-nums ${
                              idx === 0 ? "text-accent" : "text-on-surface"
                            }`}
                          >
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {!!p.outcome?.length && (
                    <ul className="m-0 flex max-w-[65ch] list-none flex-col gap-2.5 p-0 font-body text-body-md text-on-surface-muted">
                      {p.outcome.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-accent" aria-hidden="true">
                            —
                          </span>
                          <span>{normalizePowerBi(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {!!p.findings?.length && (
                    <div className="flex max-w-[65ch] flex-col gap-4">
                      {p.findings.map((f) => (
                        <div
                          key={f.title}
                          className="rounded-xl border border-border-hairline bg-surface p-5"
                        >
                          <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                            {normalizePowerBi(f.title)}
                          </h3>
                          <p className="mt-1.5 font-body text-body-sm text-on-surface-muted">
                            {normalizePowerBi(f.detail)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              )}

              {/* Report Gallery */}
              {images.length > 0 && (
                <article id="report" className="flex scroll-mt-24 flex-col gap-4">
                  <SectionDivider className="mb-2" />
                  <span className="font-mono text-mono-sm uppercase text-accent">
                    REPORT GALLERY
                  </span>
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Explore the report views
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Select any view to inspect it in full resolution.
                  </p>
                  <ReportGallery images={images} title={normalizePowerBi(p.title)} />
                </article>
              )}

              {/* 04 / Limitations & Next Steps */}
              {(!!p.limitations?.length || p.recommendation) && (
                <article id="next" className="flex scroll-mt-24 flex-col gap-4">
                  <SectionDivider className="mb-2" />
                  <span className="font-mono text-mono-sm uppercase text-accent">
                    04 / LIMITATIONS &amp; NEXT STEPS
                  </span>
                  <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                    Interpretation &amp; recommended next step
                  </h2>
                  {p.recommendation && (
                    <p className="max-w-[65ch] font-body text-body-md text-on-surface-muted text-pretty">
                      {normalizePowerBi(p.recommendation)}
                    </p>
                  )}
                  {!!p.limitations?.length && (
                    <ul className="m-0 flex max-w-[65ch] list-none flex-col gap-2.5 p-0 font-body text-body-md text-on-surface-muted">
                      {p.limitations.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="font-mono text-accent" aria-hidden="true">
                            —
                          </span>
                          <span>{normalizePowerBi(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              )}
            </div>

            {/* Right: Sticky Sidebar (4 cols) */}
            <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-4">
              <div className="flex flex-col gap-3 rounded-xl border border-border-hairline bg-surface p-6">
                <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                  On this page
                </span>
                <nav aria-label="Case study sections" className="flex flex-col gap-2">
                  <a
                    href="#question"
                    className="border-l-2 border-accent py-0.5 pl-3 font-mono text-mono-sm text-accent"
                  >
                    01 / The Business Question
                  </a>
                  {(!!p.approach?.length || !!p.challenges?.length) && (
                    <a
                      href="#approach"
                      className="border-l-2 border-border-hairline py-0.5 pl-3 font-mono text-mono-sm text-on-surface-muted transition-colors hover:border-accent hover:text-on-surface"
                    >
                      02 / Data Preparation &amp; Approach
                    </a>
                  )}
                  {(!!p.outcome?.length || !!p.findings?.length) && (
                    <a
                      href="#results"
                      className="border-l-2 border-border-hairline py-0.5 pl-3 font-mono text-mono-sm text-on-surface-muted transition-colors hover:border-accent hover:text-on-surface"
                    >
                      03 / Key Findings &amp; Output
                    </a>
                  )}
                  {images.length > 0 && (
                    <a
                      href="#report"
                      className="border-l-2 border-border-hairline py-0.5 pl-3 font-mono text-mono-sm text-on-surface-muted transition-colors hover:border-accent hover:text-on-surface"
                    >
                      Report Gallery
                    </a>
                  )}
                  {(!!p.limitations?.length || p.recommendation) && (
                    <a
                      href="#next"
                      className="border-l-2 border-border-hairline py-0.5 pl-3 font-mono text-mono-sm text-on-surface-muted transition-colors hover:border-accent hover:text-on-surface"
                    >
                      04 / Limitations &amp; Next Steps
                    </a>
                  )}
                </nav>
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-border-hairline bg-surface p-6">
                <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                  Tools &amp; Technologies
                </span>
                <div className="flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm text-on-surface"
                    >
                      {normalizePowerBi(t)}
                    </span>
                  ))}
                </div>
                {(p.source_note || p.evidence_links?.length) && (
                  <div className="flex flex-col gap-2 border-t border-border-hairline pt-4">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-muted">
                      Data &amp; Scope
                    </span>
                    {p.source_note && (
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {p.source_note}
                      </p>
                    )}
                    {p.evidence_links?.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-mono-sm text-accent hover:underline"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-border-hairline bg-surface-secondary p-6">
                <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                  Need a similar dashboard?
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  I build clean Power BI models and reporting pipelines tailored to your team’s
                  weekly decisions.
                </p>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/contact"
                    search={{ intent: "freelance" }}
                    className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-label text-label-md font-medium text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    Start a project →
                  </Link>
                </motion.div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Projects Strip */}
        {relatedProjects.length > 0 && (
          <section className="mx-auto max-w-7xl px-6 pb-16 pt-4">
            <SectionDivider />
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-lg-mobile font-semibold text-on-surface md:text-headline-lg">
                More selected work
              </h2>
              <Link
                to="/projects"
                className="editorial-link font-mono text-mono-sm text-on-surface-muted transition-colors hover:text-accent"
              >
                All projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
              {relatedProjects.map((item) => (
                <ProjectCard key={item.id} project={item} compact />
              ))}
            </div>
          </section>
        )}

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
