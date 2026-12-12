import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/portfolio/LatestProjects";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import {
  AmbientGlassBackdrop,
  normalizePowerBi,
  ScrollProgressBar,
  SectionDivider,
  SpotlightCard,
} from "@/components/portfolio/EditorialMotion";
import { getHomePageData } from "@/lib/public-data.functions";
import { DS_CASE_GRID, DS_CONTAINER, DS_SECTION } from "@/lib/design-system";
import { formatProjectCountDisplay } from "@/lib/portfolio-credibility";
import {
  EVIDENCE_LINKED_SKILL_GROUPS,
  getHomePrimaryCaseCta,
  selectHiringCases,
} from "@/lib/positioning";
import { useSiteContent } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: () => getHomePageData(),
  head: () =>
    pageHead(
      "Zain Haidar | Data & BI Analyst in Vienna, Austria",
      "Zain Haidar — Data & Business Intelligence Analyst in Vienna, Austria. SQL, Python, and Power BI case studies for revenue, service levels, and operational reporting.",
      "/",
      undefined,
      { titleMode: "exact" },
    ),
  component: Home,
});

function Home() {
  const { projects, experiences, projectsUnavailable, contentUnavailable } = Route.useLoaderData();
  const profile = useSiteContent();
  const selected = selectHiringCases(projects);
  const primaryCaseCta = getHomePrimaryCaseCta(projects);
  const projectCountDisplay = formatProjectCountDisplay(projects.length, projectsUnavailable);

  return (
    <>
      <Header />
      <ScrollProgressBar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* 1. Identity & Availability — immediately readable with zero JS entrance delay */}
        <section className="relative overflow-hidden border-b border-border-hairline">
          <AmbientGlassBackdrop />
          <div
            className="studio-dot-grid pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
          />

          <div className={`${DS_CONTAINER} relative ${DS_SECTION}`}>
            <div className="flex max-w-3xl flex-col items-start gap-5">
              <p className="font-mono text-mono-sm font-medium uppercase text-accent">
                Data &amp; Business Intelligence Analyst
              </p>

              <h1 className="font-headline text-display-lg font-semibold text-on-surface text-balance">
                Zain Haidar
              </h1>

              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border-hairline bg-white/90 px-3.5 py-2 font-mono text-mono-sm font-medium text-on-surface">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>
                  Vienna, Austria — Open to full-time, English-speaking roles in Austria and across
                  Europe.
                </span>
              </p>

              <p className="max-w-[65ch] font-body text-body-lg text-on-surface-muted text-pretty">
                I use SQL and Python to check and prepare data, then build Power BI reports that
                help teams track revenue, service levels and operational performance.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {primaryCaseCta.slug ? (
                  <Link
                    to="/projects/$slug"
                    params={{ slug: primaryCaseCta.slug }}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-label text-label-lg font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>{primaryCaseCta.label}</span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-[4px]"
                    />
                  </Link>
                ) : (
                  <Link
                    to="/projects"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-label text-label-lg font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>{primaryCaseCta.label}</span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-[4px]"
                    />
                  </Link>
                )}

                <Link
                  to="/contact"
                  search={{ intent: "employment" }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-hairline bg-white/90 px-6 py-2.5 font-label text-label-lg font-semibold text-on-surface transition-colors duration-150 hover:border-accent/40 hover:bg-white"
                >
                  Discuss a role
                </Link>
              </div>
            </div>
          </div>
        </section>

        {contentUnavailable && (
          <div className={`${DS_CONTAINER} pt-8`}>
            <p
              className="rounded-lg border border-border-hairline bg-surface-secondary px-4 py-3 font-body text-body-sm text-on-surface-muted"
              role="status"
            >
              Some portfolio content is temporarily unavailable. Please refresh to try again.
            </p>
          </div>
        )}

        {/* 2. Three Selected Cases (Pitchside, IT Help Desk, Insurance) */}
        <section id="selected-work" className={`border-b border-border-hairline ${DS_SECTION}`}>
          <div className={DS_CONTAINER}>
            <SectionDivider />
            <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                  SELECTED WORK
                </span>
                <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                  Selected case studies
                </h2>
              </div>
              <Link
                to="/projects"
                className="editorial-link group inline-flex min-h-[44px] items-center gap-1.5 font-label text-label-lg font-semibold text-on-surface transition-colors hover:text-accent"
              >
                <span>{projectCountDisplay.archiveLinkText}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-[4px]"
                />
              </Link>
            </div>

            {selected.length > 0 ? (
              <div className={DS_CASE_GRID}>
                {selected.map((p, index) => (
                  <div key={p.id} className="h-full min-w-0">
                    <ProjectCard project={p} priority={index === 0} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border-hairline bg-surface-secondary p-6">
                <p className="font-body text-body-md text-on-surface-muted">
                  Case studies are temporarily unavailable. Please refresh or browse GitHub.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 3. Compact Experience (directly after Selected Work) */}
        <section
          id="experience"
          className={`border-b border-border-hairline bg-surface-secondary ${DS_SECTION}`}
        >
          <div className={DS_CONTAINER}>
            <SectionDivider />
            <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                  EXPERIENCE
                </span>
                <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                  Career record
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  hash="experience"
                  className="editorial-link group inline-flex min-h-[44px] items-center gap-1.5 font-label text-label-md font-semibold text-on-surface transition-colors hover:text-accent"
                >
                  <span>Full timeline &amp; education</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-[4px]"
                  />
                </Link>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-accent hover:text-accent-hover hover:underline"
                >
                  Download CV
                </a>
              </div>
            </div>

            <SpotlightCard disableLift>
              <div className="divide-y divide-border-hairline">
                {experiences.map((e) => (
                  <div
                    key={e.id}
                    className="flex flex-col justify-between gap-2 p-5 transition-colors duration-150 hover:bg-accent-tint/20 sm:flex-row sm:items-center md:p-6"
                  >
                    <div className="min-w-0">
                      <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                        {normalizePowerBi(e.title)}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-muted">
                        {e.company}
                        {e.location ? ` — ${e.location}` : ""}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 self-start rounded px-2.5 py-1 font-mono text-mono-sm font-medium tabular-nums sm:self-auto ${
                        e.is_current
                          ? "bg-accent-tint text-on-accent-tint"
                          : "bg-surface-secondary text-on-surface"
                      }`}
                    >
                      {e.start_year} — {e.is_current ? "Present" : e.end_year}
                    </span>
                  </div>
                ))}
                {!experiences.length && (
                  <p className="p-6 font-body text-body-md text-on-surface-muted">
                    Experience details are temporarily unavailable.{" "}
                    <a className="text-accent underline" href={profile.resume} download>
                      Download CV
                    </a>
                    .
                  </p>
                )}
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* 4. Skills Linked to Evidence */}
        <section id="skills" className={`border-b border-border-hairline ${DS_SECTION}`}>
          <div className={DS_CONTAINER}>
            <SectionDivider />
            <div className="mb-8 flex flex-col gap-1 md:mb-10">
              <span className="font-mono text-mono-sm font-medium uppercase text-accent">
                SKILLS &amp; EVIDENCE
              </span>
              <h2 className="font-headline text-headline-lg font-semibold text-on-surface">
                Technical stack by task
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {EVIDENCE_LINKED_SKILL_GROUPS.map((group) => (
                <SpotlightCard key={group.task} disableLift className="h-full p-5 md:p-6">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                        {group.task}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-border-hairline bg-surface-secondary px-2.5 py-1 font-mono text-mono-sm font-medium text-on-surface"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="max-w-[65ch] font-body text-body-sm text-on-surface-muted">
                        {group.note}
                      </p>
                    </div>

                    {group.evidence.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border-hairline pt-3">
                        {group.evidence.map((ev) => (
                          <Link
                            key={ev.slug}
                            to="/projects/$slug"
                            params={{ slug: ev.slug }}
                            className="inline-flex min-h-[44px] items-center font-mono text-mono-sm font-medium text-accent hover:text-accent-hover hover:underline"
                          >
                            {ev.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Employment Contact & Footer */}
        <FinalCTA eyebrow="EMPLOYMENT & ENQUIRIES" />
      </main>
      <Footer />
    </>
  );
}
